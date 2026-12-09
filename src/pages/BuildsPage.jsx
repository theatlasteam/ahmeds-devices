import React, { useState } from 'react'
import { Link as RouterLink, useParams, useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItemButton,
  ListItemText,
  Tabs,
  Tab,
  Button,
  IconButton,
  Stack,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Link,
  Chip,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import DownloadIcon from '@mui/icons-material/Download'
import InfoOutlinedIcon from '@mui/icons-material/Info'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import { devices } from '../devices'

export default function BuildsPage({ t, lang }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const activeDev = devices.find((d) => d.id === id) || devices[0]
  const [search, setSearch] = useState('')
  const [subTab, setSubTab] = useState(0)
  const [fileInfo, setFileInfo] = useState(null)

  const filteredDevices = devices.filter((d) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      d.fullName.toLowerCase().includes(q) ||
      d.codename.toLowerCase().includes(q) ||
      d.manufacturer.toLowerCase().includes(q)
    )
  })

  const grouped = filteredDevices.reduce((acc, d) => {
    acc[d.manufacturer] = acc[d.manufacturer] || []
    acc[d.manufacturer].push(d)
    return acc
  }, {})

  return (
    <Box sx={{ display: 'flex', minHeight: 'calc(100vh - 120px)', flexDirection: { xs: 'column', md: 'row' } }}>
      {/* Left Sidebar (download.lineageos.org style) */}
      <Box
        sx={{
          width: { xs: '100%', md: 270 },
          flexShrink: 0,
          borderRight: { md: 1 },
          borderBottom: { xs: 1, md: 0 },
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        <Box sx={{ p: 2 }}>
          <TextField
            variant="standard"
            fullWidth
            placeholder={lang === 'ru' ? 'Поиск устройства…' : 'Search...'}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </Box>
        <Divider />

        {Object.entries(grouped).map(([brand, list]) => (
          <Accordion key={brand} defaultExpanded disableGutters elevation={0} sx={{ bgcolor: 'transparent' }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="subtitle2" fontWeight={600}>
                {brand}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ p: 0 }}>
              <List disablePadding>
                {list.map((d) => (
                  <ListItemButton
                    key={d.id}
                    selected={d.id === activeDev.id}
                    onClick={() => navigate(`/devices/${d.id}/builds`)}
                    sx={{
                      px: 2.5,
                      '&.Mui-selected': {
                        bgcolor: 'primary.main',
                        color: '#fff',
                        '&:hover': { bgcolor: 'primary.dark' },
                        '& .MuiTypography-root': { color: '#fff' },
                      },
                    }}
                  >
                    <ListItemText
                      primary={d.name}
                      secondary={d.codename}
                      primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
                      secondaryTypographyProps={{ fontSize: 12 }}
                    />
                  </ListItemButton>
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      {/* Main Download Portal Content */}
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        {/* Sub-header breadcrumb + tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider', px: { xs: 2, md: 4 }, pt: 2.5 }}>
          <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
            {activeDev.manufacturer} &rsaquo; <strong>{activeDev.name}</strong>{' '}
            <Box component="span" sx={{ color: 'text.secondary', ml: 1, fontSize: 14 }}>
              {activeDev.codename}
            </Box>
          </Typography>

          <Tabs value={subTab} onChange={(_, v) => setSubTab(v)}>
            <Tab label={lang === 'ru' ? 'СБОРКИ' : 'BUILDS'} />
            <Tab label={lang === 'ru' ? 'ИЗМЕНЕНИЯ' : 'CHANGES'} />
            <Tab
              label={
                <Stack direction="row" spacing={0.5} alignItems="center">
                  <span>{lang === 'ru' ? 'ГАЙДЫ И ИНФО' : 'GUIDES & INFO'}</span>
                  <OpenInNewIcon sx={{ fontSize: 14 }} />
                </Stack>
              }
              onClick={(e) => {
                e.preventDefault()
                navigate(`/devices/${activeDev.id}`)
              }}
            />
          </Tabs>
        </Box>

        <Box sx={{ maxWidth: 820, mx: 'auto', px: { xs: 2, md: 4 }, py: 4 }}>
          {subTab === 0 && (
            <>
              <Typography variant="h4" fontWeight={500} gutterBottom>
                {lang === 'ru' ? 'Скачать сборки' : 'Download builds'}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {lang === 'ru'
                  ? 'Не все образы обязательны для установки. Перед прошивкой изучите '
                  : 'Not all images are necessary for installation or upgrades. Check your device’s '}
                <Link component={RouterLink} to={`/devices/${activeDev.id}/install`} underline="hover">
                  {lang === 'ru' ? 'инструкцию по установке' : 'wiki install guide'}
                </Link>
                .
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
                {lang === 'ru'
                  ? 'Все файлы размещены напрямую в GitHub Releases — зеркала не требуются.'
                  : 'All files are hosted directly on GitHub Releases — no third-party mirrors required.'}
              </Typography>

              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h6" fontWeight={500}>
                  {lang === 'ru' ? 'Последняя сборка' : 'Latest'} ({activeDev.releaseTag})
                </Typography>
                <Chip label={activeDev.statusBadge[lang]} size="small" color="warning" />
              </Stack>

              {/* Rounded outlined download container (exact download.lineageos.org style) */}
              <Box
                sx={{
                  border: 1,
                  borderColor: 'divider',
                  borderRadius: 2,
                  overflow: 'hidden',
                  bgcolor: 'background.paper',
                }}
              >
                {activeDev.releaseAssets.map((asset, idx) => (
                  <React.Fragment key={asset.name}>
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      spacing={2}
                      sx={{
                        px: 2.5,
                        py: 1.5,
                        '&:hover': { bgcolor: 'action.hover' },
                      }}
                    >
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography
                          variant="body2"
                          sx={{ fontFamily: 'monospace', fontSize: 14, wordBreak: 'break-all' }}
                        >
                          {asset.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {asset.size} • {asset.desc[lang]}
                        </Typography>
                      </Box>

                      <Stack direction="row" spacing={1} alignItems="center" sx={{ flexShrink: 0 }}>
                        <Button
                          component="a"
                          href={asset.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="contained"
                          size="small"
                          sx={{ minWidth: 44, px: 1.5, borderRadius: 1.5 }}
                          aria-label={`Download ${asset.name}`}
                        >
                          <DownloadIcon fontSize="small" />
                        </Button>
                        <IconButton size="small" onClick={() => setFileInfo(asset)} aria-label="File info">
                          <InfoOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </Stack>
                    {idx < activeDev.releaseAssets.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </Box>
            </>
          )}

          {subTab === 1 && (
            <>
              <Typography variant="h4" fontWeight={500} gutterBottom>
                {t.changelogLabel}
              </Typography>
              {activeDev.builds.map((b) => (
                <Box
                  key={b.version}
                  sx={{
                    border: 1,
                    borderColor: 'divider',
                    borderRadius: 2,
                    p: 2.5,
                    mb: 2.5,
                    bgcolor: 'background.paper',
                  }}
                >
                  <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="h6" color="primary" fontWeight={500}>
                      {b.version}
                    </Typography>
                    <Chip label={b.type} size="small" color="warning" />
                    <Typography variant="caption" color="text.secondary">
                      {b.date} • {b.format} • {b.size}
                    </Typography>
                  </Stack>
                  <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                    {b.changelog[lang].map((c, i) => (
                      <Typography component="li" variant="body2" key={i} sx={{ mb: 0.5 }}>
                        {c}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              ))}
            </>
          )}
        </Box>
      </Box>

      {/* File Info / SHA-256 Dialog */}
      <Dialog open={Boolean(fileInfo)} onClose={() => setFileInfo(null)} maxWidth="sm" fullWidth>
        {fileInfo && (
          <>
            <DialogTitle sx={{ fontFamily: 'monospace', fontSize: 16 }}>{fileInfo.name}</DialogTitle>
            <DialogContent dividers>
              <Typography variant="body2" gutterBottom>
                <strong>{t.colSize}:</strong> {fileInfo.size}
              </Typography>
              <Typography variant="body2" gutterBottom>
                <strong>SHA-256:</strong>
              </Typography>
              <Box
                sx={{
                  p: 1.5,
                  bgcolor: 'action.hover',
                  borderRadius: 1,
                  fontFamily: 'monospace',
                  fontSize: 12,
                  wordBreak: 'break-all',
                }}
              >
                {fileInfo.sha256}
              </Box>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setFileInfo(null)}>Close</Button>
              <Button
                component="a"
                href={fileInfo.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                startIcon={<DownloadIcon />}
              >
                {t.downloadBtn}
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  )
}
