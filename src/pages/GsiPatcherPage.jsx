import React, { useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import {
  Container,
  Typography,
  Box,
  Alert,
  AlertTitle,
  Paper,
  Stack,
  Switch,
  FormControlLabel,
  Button,
  Chip,
  Divider,
  Link,
  LinearProgress,
} from '@mui/material'
import ScienceIcon from '@mui/icons-material/Science'
import DownloadIcon from '@mui/icons-material/Download'
import BuildIcon from '@mui/icons-material/Build'
import { devices } from '../devices'

const PATCH_OPTIONS = [
  {
    id: 'low_ram',
    defaultOn: true,
    title: {
      en: '2 GB RAM Survival & LMKD Tuning',
      ru: 'Выживание на 2 ГБ ОЗУ и настройка LMKD',
    },
    desc: {
      en: 'Applies low_ram=true, relaxes lmkd thresholds, disables heavy backgrounddexopt/psi kills so launchers stay alive.',
      ru: 'Включает low_ram=true, смягчает пороги lmkd и отключает агрессивный PSI-килл, чтобы лаунчер не вылетал.',
    },
    props: [
      'ro.config.low_ram=true',
      'ro.lmk.use_psi=false',
      'ro.lmk.low=1001',
      'ro.lmk.medium=1001',
      'ro.lmk.critical=1001',
      'persist.sys.lmk.reportkills=false',
    ],
  },
  {
    id: 'vndk27',
    defaultOn: true,
    title: {
      en: 'VNDK 27 / Android 8.1 Vendor Compat',
      ru: 'Совместимость с VNDK 27 / Android 8.1 Vendor',
    },
    desc: {
      en: 'Sets first_api_level=27, disables strict FUSE/BPF checks that fail on MediaTek 4.9 kernels.',
      ru: 'Задаёт first_api_level=27 и отключает строгие проверки FUSE/BPF, ломающиеся на ядре MediaTek 4.9.',
    },
    props: [
      'ro.product.first_api_level=27',
      'ro.vndk.version=27',
      'ro.treble.enabled=true',
      'persist.sys.fflag.override.settings_fuse=false',
    ],
  },
  {
    id: 'mt6765_display',
    defaultOn: true,
    title: {
      en: 'MT6765 / PowerVR GE8320 Display Fixes',
      ru: 'Фиксы дисплея MT6765 / PowerVR GE8320',
    },
    desc: {
      en: 'Forces OpenGL HWUI renderer, disables HDR SurfaceFlinger paths, and sets 280 DPI for 720x1440.',
      ru: 'Принудительно включает OpenGL HWUI, отключает HDR в SurfaceFlinger и ставит 280 DPI под 720x1440.',
    },
    props: [
      'debug.hwui.renderer=opengl',
      'ro.surface_flinger.has_HDR_display=false',
      'ro.sf.lcd_density=280',
      'debug.sf.latch_unsignaled=1',
    ],
  },
  {
    id: 'adb_debug',
    defaultOn: true,
    title: {
      en: 'ADB Root & Permissive Bringup',
      ru: 'ADB Root и отладка при запуске',
    },
    desc: {
      en: 'Enables unauthenticated ADB over USB on first boot so you can pull logcat/dmesg if it bootloops.',
      ru: 'Включает ADB без авторизации при первом запуске для снятия logcat/dmesg при бутлупе.',
    },
    props: [
      'ro.adb.secure=0',
      'ro.debuggable=1',
      'persist.sys.usb.config=mtp,adb',
    ],
  },
  {
    id: 'debloat',
    defaultOn: true,
    title: {
      en: 'Debloat Heavy OEM Apps (Fit System)',
      ru: 'Удаление тяжёлых OEM-приложений',
    },
    desc: {
      en: 'Removes Bixby, AR, GameTools, LiveWallpapers, and heavy bloatware to fit cactus system partition & 2 GB RAM.',
      ru: 'Удаляет Bixby, AR, GameTools, живые обои и тяжёлый софт, чтобы влезть в раздел system и 2 ГБ ОЗУ.',
    },
    props: [],
  },
]

export default function GsiPatcherPage({ t, lang }) {
  const { id } = useParams()
  const dev = devices.find((d) => d.id === id) || devices[0]

  const [enabled, setEnabled] = useState(() =>
    Object.fromEntries(PATCH_OPTIONS.map((o) => [o.id, o.defaultOn]))
  )
  const [selectedFile, setSelectedFile] = useState(null)
  const [patching, setPatching] = useState(false)
  const [logs, setLogs] = useState([])
  const [patchError, setPatchError] = useState('')
  const [patchedResult, setPatchedResult] = useState(null)

  const handleBrowserPatch = () => {
    if (!selectedFile) return
    setPatching(true)
    setPatchError('')
    setPatchedResult(null)
    setLogs([])

    const propsText = PATCH_OPTIONS.filter((o) => enabled[o.id])
      .flatMap((o) => o.props)
      .join('\n')

    const worker = new Worker(new URL('../workers/ext4Patcher.worker.js', import.meta.url), {
      type: 'module',
    })

    worker.onmessage = (e) => {
      const msg = e.data
      if (msg.type === 'log') {
        setLogs((prev) => [...prev, msg.message])
      } else if (msg.type === 'done') {
        const url = URL.createObjectURL(msg.blob)
        setPatchedResult({ url, filename: msg.filename, size: msg.blob.size })
        setLogs((prev) => [...prev, `[+] Ready: ${msg.filename}`])
        setPatching(false)
        worker.terminate()
      } else if (msg.type === 'error') {
        setPatchError(msg.message)
        setPatching(false)
        worker.terminate()
      }
    }

    worker.onerror = (err) => {
      setPatchError(err.message || 'Worker error')
      setPatching(false)
      worker.terminate()
    }

    worker.postMessage({ file: selectedFile, propsText })
  }

  const toggle = (optId) => {
    setEnabled((prev) => ({ ...prev, [optId]: !prev[optId] }))
  }

  const generatedScript = useMemo(() => {
    const props = PATCH_OPTIONS.filter((o) => enabled[o.id]).flatMap((o) => o.props)
    const propLines = props.map((p) => `  echo "${p}" >> "$MNT/system/build.prop"`).join('\n')

    const debloatBlock = enabled.debloat
      ? `
echo "[*] Debloating heavy OEM packages..."
for app in Bixby BixbyAgent BixbyVision ARZone GameTools LiveWallpapersPicker Velvet; do
  rm -rf "$MNT/system/app/$app" "$MNT/system/priv-app/$app" "$MNT/system/product/app/$app" "$MNT/system/product/priv-app/$app" 2>/dev/null || true
done`
      : ''

    return `#!/usr/bin/env bash
set -euo pipefail

GSI_IMG="\${1:-${gsiPath}}"
OUT_IMG="\${GSI_IMG%.img}-cactus-patched.img"
MNT="./mnt_cactus_gsi"

echo "[*] Copying $GSI_IMG -> $OUT_IMG"
cp "$GSI_IMG" "$OUT_IMG"

echo "[*] Resizing & mounting ext4 image..."
e2fsck -fy "$OUT_IMG" || true
resize2fs "$OUT_IMG" 2300M || true
mkdir -p "$MNT"
sudo mount -o loop,rw "$OUT_IMG" "$MNT"

trap 'sudo umount "$MNT" 2>/dev/null || true; rmdir "$MNT" 2>/dev/null || true' EXIT

echo "[*] Applying cactus (${dev.codename}) build.prop tweaks..."
sudo bash -c 'cat >> "'"$MNT"'/system/build.prop" << "EOF"
# --- ahmeds-devices cactus experimental GSI patch ---
${props.join('\n')}
EOF'
${debloatBlock}

sync
echo "[+] Done! Flash $OUT_IMG to system, format data, and boot with Vendor-0.6-ARM64."`
  }, [enabled, gsiPath, dev.codename])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedScript)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const handleDownload = () => {
    const blob = new Blob([generatedScript], { type: 'text/x-shellscript' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `patch-${dev.codename}-gsi.sh`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 3, md: 5 }, px: { xs: 2, sm: 3 } }}>
      <Link
        component={RouterLink}
        to={`/devices/${dev.id}`}
        underline="hover"
        sx={{ display: 'inline-block', mb: 1.5, fontSize: 14 }}
      >
        &lt; {dev.fullName}
      </Link>

      <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
        <ScienceIcon color="warning" fontSize="large" />
        <Typography variant="h4" component="h1" sx={{ fontWeight: 400, fontSize: { xs: 26, md: 34 } }}>
          {lang === 'ru' ? 'Экспериментальный GSI-патчер' : 'Experimental GSI Patcher'}
        </Typography>
        <Chip label="EXPERIMENTAL" size="small" color="warning" />
      </Stack>

      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {lang === 'ru'
          ? `Применяет трюки от One UI 4.1 (${dev.codename}) к любому ARM64 GSI-образу для запуска на Vendor-0.6-ARM64.`
          : `Applies our One UI 4.1 (${dev.codename}) bringup tricks to any ARM64 GSI image for Vendor-0.6-ARM64.`}
      </Typography>

      <Alert severity="warning" variant="outlined" sx={{ mb: 3 }}>
        <AlertTitle>{lang === 'ru' ? 'Внимание' : 'Heads up'}</AlertTitle>
        {lang === 'ru'
          ? 'Работает не со всеми GSI. Обязательно сделайте бэкап и используйте Vendor-0.6-ARM64-cactus-dieD-edit-v9.1.'
          : 'Not guaranteed on every GSI. Always back up first and pair with Vendor-0.6-ARM64-cactus-dieD-edit-v9.1.'}
      </Alert>

      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
          <BuildIcon color="primary" fontSize="small" />
          <Typography variant="h6" sx={{ fontWeight: 500 }}>
            {lang === 'ru' ? '1. Выберите патчи' : '1. Select Patches'}
          </Typography>
        </Stack>

        <Stack divider={<Divider flexItem />} spacing={1.5}>
          {PATCH_OPTIONS.map((opt) => (
            <Box key={opt.id}>
              <FormControlLabel
                control={
                  <Switch
                    checked={Boolean(enabled[opt.id])}
                    onChange={() => toggle(opt.id)}
                    color="primary"
                  />
                }
                label={
                  <Typography variant="subtitle1" sx={{ fontWeight: 500, fontSize: { xs: 15, sm: 16 } }}>
                    {opt.title[lang] || opt.title.en}
                  </Typography>
                }
                sx={{ width: '100%', m: 0, py: 0.5 }}
              />
              <Typography variant="body2" color="text.secondary" sx={{ pl: { xs: 0, sm: 6.5 }, pb: 0.5 }}>
                {opt.desc[lang] || opt.desc.en}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Paper>

      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 500, mb: 1 }}>
          {lang === 'ru' ? '2. Патч прямо в браузере (Web Worker)' : '2. Patch in Browser (Web Worker)'}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {lang === 'ru'
            ? 'Читает ext4 .img через File.slice() без загрузки всего файла в ОЗУ. Работает на телефоне и ПК.'
            : 'Streams ext4 .img via File.slice() without loading the whole file into RAM. Works on mobile & desktop.'}
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mb: 2 }}>
          <Button variant="outlined" component="label" fullWidth sx={{ py: 1.25 }}>
            {selectedFile
              ? `${selectedFile.name} (${(selectedFile.size / 1024 / 1024).toFixed(0)} MB)`
              : lang === 'ru'
                ? 'Выбрать GSI .img файл'
                : 'Choose GSI .img File'}
            <input
              type="file"
              accept=".img"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0] || null
                setSelectedFile(f)
                if (f) setGsiPath(f.name)
                setPatchedResult(null)
                setPatchError('')
              }}
            />
          </Button>
          <Button
            variant="contained"
            color="warning"
            disabled={!selectedFile || patching}
            onClick={handleBrowserPatch}
            fullWidth
            sx={{ py: 1.25 }}
          >
            {patching
              ? lang === 'ru'
                ? 'Патчинг...'
                : 'Patching...'
              : lang === 'ru'
                ? 'Пропатчить .img'
                : 'Patch .img Now'}
          </Button>
        </Stack>

        {patching && <LinearProgress sx={{ mb: 2 }} />}

        {patchError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {patchError}
          </Alert>
        )}

        {logs.length > 0 && (
          <Box
            component="pre"
            sx={{
              p: 1.5,
              mb: 2,
              borderRadius: 1,
              bgcolor: 'action.hover',
              fontSize: 12,
              fontFamily: 'monospace',
              overflowX: 'auto',
              m: 0,
            }}
          >
            {logs.join('\n')}
          </Box>
        )}

        {patchedResult && (
          <Button
            variant="contained"
            color="success"
            startIcon={<DownloadIcon />}
            href={patchedResult.url}
            download={patchedResult.filename}
            fullWidth
            sx={{ py: 1.25, mt: 1 }}
          >
            {lang === 'ru' ? `Скачать ${patchedResult.filename}` : `Download ${patchedResult.filename}`}
          </Button>
        )}
      </Paper>
    </Container>
  )
}
