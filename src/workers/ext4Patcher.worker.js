// Web Worker for streaming ext4 GSI .img inspection & in-browser build.prop patching
// Uses File.slice() to avoid loading multi-GB images into RAM.

const EXT4_SUPERBLOCK_OFFSET = 1024
const EXT4_MAGIC = 0xef53

function readU16(view, off) {
  return view.getUint16(off, true)
}

function readU32(view, off) {
  return view.getUint32(off, true)
}

function readU64(view, off) {
  const lo = view.getUint32(off, true)
  const hi = view.getUint32(off + 4, true)
  return hi * 0x100000000 + lo
}

async function readSlice(file, offset, length) {
  const blob = file.slice(offset, offset + length)
  const buf = await blob.arrayBuffer()
  return new DataView(buf)
}

function parseSuperblock(view) {
  const magic = readU16(view, 0x38)
  if (magic !== EXT4_MAGIC) {
    throw new Error(`Not a valid ext4 image (magic=0x${magic.toString(16)}, expected 0xef53). If compressed (.xz/.gz), decompress it first.`)
  }
  const logBlockSize = readU32(view, 0x18)
  const blockSize = 1024 << logBlockSize
  const inodesCount = readU32(view, 0x00)
  const blocksCountLo = readU32(view, 0x04)
  const blocksPerGroup = readU32(view, 0x20)
  const inodesPerGroup = readU32(view, 0x28)
  const inodeSize = readU16(view, 0x58) || 128
  const descSize = readU16(view, 0xfe) || 32
  const featureIncompat = readU32(view, 0x60)
  const is64Bit = Boolean(featureIncompat & 0x80)
  const bgDescSize = is64Bit && descSize >= 64 ? descSize : 32

  return {
    blockSize,
    inodesCount,
    blocksCountLo,
    blocksPerGroup,
    inodesPerGroup,
    inodeSize,
    bgDescSize,
    is64Bit,
  }
}

async function readInode(file, sb, inodeNum) {
  const group = Math.floor((inodeNum - 1) / sb.inodesPerGroup)
  const index = (inodeNum - 1) % sb.inodesPerGroup
  const bgdtOffset = sb.blockSize === 1024 ? 2048 : sb.blockSize
  const bgDescView = await readSlice(file, bgdtOffset + group * sb.bgDescSize, sb.bgDescSize)

  let inodeTableBlock = readU32(bgDescView, 0x08)
  if (sb.is64Bit && sb.bgDescSize >= 64) {
    inodeTableBlock += readU32(bgDescView, 0x28) * 0x100000000
  }

  const inodeOffset = inodeTableBlock * sb.blockSize + index * sb.inodeSize
  const view = await readSlice(file, inodeOffset, sb.inodeSize)
  const mode = readU16(view, 0x00)
  const sizeLo = readU32(view, 0x04)
  const flags = readU32(view, 0x20)
  const usesExtents = Boolean(flags & 0x80000)

  return { inodeOffset, mode, size: sizeLo, flags, usesExtents, view }
}

function getExtentBlocks(inodeView, blockSize) {
  // Extent header starts at offset 0x28 in inode
  const magic = readU16(inodeView, 0x28)
  if (magic !== 0xf30a) return []
  const entries = readU16(inodeView, 0x2a)
  const depth = readU16(inodeView, 0x2e)
  if (depth !== 0) return [] // leaf extents only for small files/dirs

  const blocks = []
  for (let i = 0; i < entries; i++) {
    const off = 0x34 + i * 12
    const len = readU16(inodeView, off + 4)
    const startHi = readU16(inodeView, off + 6)
    const startLo = readU32(inodeView, off + 8)
    const startBlock = startHi * 0x100000000 + startLo
    for (let b = 0; b < len; b++) {
      blocks.push((startBlock + b) * blockSize)
    }
  }
  return blocks
}

async function findEntryInDir(file, sb, dirInodeNum, targetName) {
  const inode = await readInode(file, sb, dirInodeNum)
  const blockOffsets = inode.usesExtents ? getExtentBlocks(inode.view, sb.blockSize) : []
  const decoder = new TextDecoder()

  for (const blkOff of blockOffsets) {
    const blk = await readSlice(file, blkOff, sb.blockSize)
    let pos = 0
    while (pos + 8 <= sb.blockSize) {
      const entryInode = readU32(blk, pos)
      const recLen = readU16(blk, pos + 4)
      const nameLen = blk.getUint8(pos + 6)
      if (recLen === 0) break
      if (entryInode !== 0 && nameLen > 0) {
        const nameBytes = new Uint8Array(blk.buffer, blk.byteOffset + pos + 8, nameLen)
        const name = decoder.decode(nameBytes)
        if (name === targetName) return entryInode
      }
      pos += recLen
    }
  }
  return null
}

async function findFileInode(file, sb, pathParts) {
  let currentInode = 2 // root inode
  for (const part of pathParts) {
    currentInode = await findEntryInDir(file, sb, currentInode, part)
    if (!currentInode) return null
  }
  return readInode(file, sb, currentInode)
}

self.onmessage = async (e) => {
  const { file, propsText } = e.data
  try {
    self.postMessage({ type: 'log', message: `Inspecting ${file.name} (${(file.size / 1024 / 1024).toFixed(1)} MB)...` })
    const sbView = await readSlice(file, EXT4_SUPERBLOCK_OFFSET, 1024)
    const sb = parseSuperblock(sbView)
    self.postMessage({
      type: 'log',
      message: `ext4 detected: blockSize=${sb.blockSize}, inodes=${sb.inodesCount}, 64bit=${sb.is64Bit}`,
    })

    // Try /system/build.prop (SAR) or /build.prop
    let targetInode = await findFileInode(file, sb, ['system', 'build.prop'])
    let targetPath = '/system/build.prop'
    if (!targetInode) {
      targetInode = await findFileInode(file, sb, ['build.prop'])
      targetPath = '/build.prop'
    }

    if (!targetInode) {
      throw new Error('Could not locate /system/build.prop or /build.prop in this ext4 image.')
    }

    const blocks = targetInode.usesExtents ? getExtentBlocks(targetInode.view, sb.blockSize) : []
    if (blocks.length === 0) {
      throw new Error(`${targetPath} does not use direct extents (unsupported layout for in-browser patch).`)
    }

    self.postMessage({
      type: 'log',
      message: `Found ${targetPath} (${targetInode.size} bytes across ${blocks.length} blocks).`,
    })

    const encoder = new TextEncoder()
    const appendBytes = encoder.encode(`\n# --- ahmeds-devices cactus patch ---\n${propsText}\n`)
    const capacity = blocks.length * sb.blockSize
    const newSize = targetInode.size + appendBytes.length

    if (newSize > capacity) {
      throw new Error(
        `Not enough slack space in ${targetPath} blocks (${newSize} > ${capacity} bytes). Use the Linux/Termux script to resize2fs.`
      )
    }

    // Build patched chunks: stream original file, replacing only the tail of build.prop + inode size
    const lastBlockIdx = Math.floor(targetInode.size / sb.blockSize)
    const offsetInBlock = targetInode.size % sb.blockSize
    const patchFileOffset = blocks[lastBlockIdx] + offsetInBlock

    self.postMessage({ type: 'log', message: `Patching ${appendBytes.length} bytes in-place at offset 0x${patchFileOffset.toString(16)}...` })

    // Create sparse/blob parts referencing original file slices + patched bytes
    const sizeBytes = new Uint8Array(4)
    new DataView(sizeBytes.buffer).setUint32(0, newSize, true)
    const inodeSizeOffset = targetInode.inodeOffset + 0x04

    // Order edits by file offset
    const edits = [
      { offset: inodeSizeOffset, bytes: sizeBytes },
      { offset: patchFileOffset, bytes: appendBytes },
    ].sort((a, b) => a.offset - b.offset)

    const parts = []
    let cursor = 0
    for (const edit of edits) {
      if (edit.offset > cursor) {
        parts.push(file.slice(cursor, edit.offset))
      }
      parts.push(edit.bytes)
      cursor = edit.offset + edit.bytes.length
    }
    if (cursor < file.size) {
      parts.push(file.slice(cursor, file.size))
    }

    const outBlob = new Blob(parts, { type: 'application/octet-stream' })
    self.postMessage({
      type: 'done',
      blob: outBlob,
      filename: file.name.replace(/\.img$/i, '') + '-cactus-patched.img',
    })
  } catch (err) {
    self.postMessage({ type: 'error', message: err.message || String(err) })
  }
}
