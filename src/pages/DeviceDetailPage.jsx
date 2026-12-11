import React, { useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import {
  Container,
  Typography,
  Grid,
  Box,
  Alert,
  AlertTitle,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Divider,
  Dialog,
  DialogContent,
  Link,
  Chip,
  Stack,
} from '@mui/material'
import { devices } from '../devices'

function Kbd({ children }) {
  return (
    <Box
      component="kbd"
      sx={{
        display: 'inline-block',
        px: 0.9,
        py: 0.2,
        mx: 0.3,
        fontSize: 12,
        fontFamily: 'monospace',
        bgcolor: 'action.selected',
        border: 1,
        borderColor: 'divider',
        borderRadius: 1,
      }}
    >
      {children}
    </Box>
  )
}

export default function DeviceDetailPage({ t, lang }) {
  const { id } = useParams()
  const dev = devices.find((d) => d.id === id) || devices[0]
  const [lightbox, setLightbox] = useState(null)

  const specRows = [
    [t.specStatus, dev.statusBadge[lang]],
    [t.specSoc, dev.specs.soc],
    [t.specRam, dev.specs.ram],
    [t.specCpu, dev.specs.cpu],
    [t.specGpu, dev.specs.gpu],
    [t.specStorage, dev.specs.storage],
    [t.specDisplay, dev.specs.display],
    [t.specVendor, dev.specs.vendor],
    [t.specKernel, dev.specs.kernel],
  ]

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Grid container spacing={6} alignItems="flex-start">
        {/* Left editorial wiki column (like wiki.lineageos.org/devices/<codename>/) */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Link
            component={RouterLink}
            to="/devices"
            underline="hover"
            sx={{ display: 'inline-block', mb: 1.5, fontSize: 14 }}
          >
            &lt; {t.navDevices}
          </Link>

          <Typography variant="h2" component="h1" sx={{ fontWeight: 300, fontSize: { xs: 34, md: 46 }, lineHeight: 1.15 }}>
            {dev.fullName}
          </Typography>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mt: 1, mb: 3 }} flexWrap="wrap" useFlexGap>
            <Typography variant="subtitle1" color="text.secondary">
              codename: {dev.codename}
            </Typography>
            <Chip
              label={dev.statusBadge[lang]}
              size="small"
              color={dev.statusType === 'active' ? 'success' : 'warning'}
            />
          </Stack>

          <Alert severity={dev.notice?.severity || 'warning'} variant="outlined" sx={{ mb: 4 }}>
            <AlertTitle>{dev.notice ? dev.notice.title[lang] : t.statusWarningTitle}</AlertTitle>
            {dev.notice ? dev.notice.body[lang] : t.statusWarningBody}
          </Alert>

          {/* Downloads */}
          <Typography variant="h4" sx={{ fontWeight: 400, mb: 1 }}>
            {t.navBuilds}
          </Typography>
          <Typography variant="body1" sx={{ mb: dev.hasGsiPatcher ? 1 : 3.5 }}>
            <Link component={RouterLink} to={`/devices/${dev.id}/builds`} underline="hover">
              {lang === 'ru' ? 'Скачать сборки здесь' : 'Get the builds here'}
            </Link>
          </Typography>
          {dev.hasGsiPatcher && (
            <Typography variant="body1" sx={{ mb: 3.5 }}>
              <Link component={RouterLink} to={`/devices/${dev.id}/patcher`} underline="hover">
                {lang === 'ru' ? 'Экспериментальный GSI-патчер (бета)' : 'Experimental GSI Patcher (beta)'}
              </Link>
            </Typography>
          )}

          {/* Guides (links to separate pages like LineageOS Wiki) */}
          <Typography variant="h4" sx={{ fontWeight: 400, mb: 1 }}>
            {lang === 'ru' ? 'Руководства' : 'Guides'}
          </Typography>
          <Box component="ul" sx={{ pl: 2.5, mb: 4, '& li': { mb: 0.75, fontSize: 15 } }}>
            <li>
              <Link component={RouterLink} to={`/devices/${dev.id}/install`} underline="hover">
                {lang === 'ru' ? 'Пошаговая установка' : 'Installation'}
              </Link>
            </li>
            <li>
              <Link component={RouterLink} to={`/devices/${dev.id}/builds`} underline="hover">
                {lang === 'ru' ? 'Сборки и список изменений' : 'Builds & changelog'}
              </Link>
            </li>
          </Box>

          {/* Special boot modes (per-device) */}
          <Typography variant="h4" sx={{ fontWeight: 400, mb: 1.5 }}>
            {lang === 'ru' ? 'Режимы загрузки' : 'Special boot modes'}
          </Typography>
          <Box component="ul" sx={{ pl: 2.5, mb: 4, '& li': { mb: 1, fontSize: 15 } }}>
            {dev.bootModes ? (
              dev.bootModes[lang].map((m, idx) => (
                <li key={idx}>
                  <strong>{m.label}:</strong> {m.text}
                  {m.keys && (
                    <>
                      {' '}
                      {m.keys.map((k, ki) => (
                        <React.Fragment key={ki}>
                          {ki > 0 && ' + '}
                          <Kbd>{k}</Kbd>
                        </React.Fragment>
                      ))}
                      .
                    </>
                  )}
                  {m.code && (
                    <>
                      {' '}
                      <Kbd>{m.code}</Kbd>.
                    </>
                  )}
                </li>
              ))
            ) : (
              <>
                <li>
                  <strong>OrangeFox Recovery:</strong>{' '}
                  {lang === 'ru' ? 'На выключенном устройстве зажмите' : 'With the device powered off, hold'}{' '}
                  <Kbd>Volume Up</Kbd> + <Kbd>Power</Kbd>.
                </li>
                <li>
                  <strong>Fastboot:</strong>{' '}
                  {lang === 'ru' ? 'На выключенном устройстве зажмите' : 'With the device powered off, hold'}{' '}
                  <Kbd>Volume Down</Kbd> + <Kbd>Power</Kbd>.
                </li>
              </>
            )}
          </Box>

          {/* Working & Known Quirks */}
          <Typography variant="h4" sx={{ fontWeight: 400, mb: 1.5 }}>
            {dev.statusType === 'active'
              ? lang === 'ru'
                ? 'Ограничения и нюансы'
                : 'Known limitations'
              : lang === 'ru'
                ? 'Известные проблемы (PoC)'
                : 'Known quirks (PoC)'}
          </Typography>
          <Box component="ul" sx={{ pl: 2.5, mb: 4, '& li': { mb: 0.8, fontSize: 15 } }}>
            {dev.broken[lang].map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 300, mb: 1.5 }}>
            {t.workingTitle}
          </Typography>
          <Box component="ul" sx={{ pl: 2.5, mb: 4, '& li': { mb: 0.8, fontSize: 15 } }}>
            {dev.working[lang].map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </Box>

          {/* Engineering Log */}
          <Typography variant="h4" sx={{ fontWeight: 300, mb: 1.5 }}>
            {t.tabLog}
          </Typography>
          <Box sx={{ mb: 4 }}>
            {dev.engineeringLog[lang].map((entry, i) => (
              <Box key={i} sx={{ mb: 2.5 }}>
                <Typography variant="subtitle1" fontWeight={600} color="primary">
                  {entry.step}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25 }}>
                  {entry.detail}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* Screenshots */}
          {dev.screenshots?.length > 0 && (
            <>
              <Typography variant="h4" sx={{ fontWeight: 300, mb: 2 }}>
                {t.tabScreenshots}
              </Typography>
              <Grid container spacing={2}>
                {dev.screenshots.map((shot, i) => (
                  <Grid size={{ xs: 6, sm: 4 }} key={i}>
                    <Box
                      onClick={() => setLightbox(shot)}
                      sx={{
                        cursor: 'pointer',
                        border: 1,
                        borderColor: 'divider',
                        borderRadius: 1,
                        overflow: 'hidden',
                        transition: 'transform 0.15s ease',
                        '&:hover': { transform: 'translateY(-2px)' },
                      }}
                    >
                      <Box component="img" src={shot.src} alt={shot.caption[lang]} sx={{ width: '100%', display: 'block' }} />
                      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', p: 1 }}>
                        {shot.caption[lang]}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </>
          )}
        </Grid>

        {/* Right Specifications Column (clean borderless LineageOS Wiki infobox) */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Box sx={{ textAlign: 'center', mb: 2 }}>
            <Box
              component="img"
              src={dev.image}
              alt={dev.fullName}
              sx={{
                height: 280,
                maxWidth: '100%',
                objectFit: 'contain',
                mb: 1.5,
              }}
            />
            <Typography variant="subtitle2" fontWeight={600}>
              {dev.fullName} ({dev.codename})
            </Typography>
          </Box>

          <Divider />
          <Typography variant="subtitle2" fontWeight={700} align="center" sx={{ py: 1.25 }}>
            {t.infoboxTitle}
          </Typography>
          <Divider />

          <Table size="small">
            <TableBody>
              {specRows.map(([k, v]) => (
                <TableRow key={k}>
                  <TableCell sx={{ fontWeight: 600, borderColor: 'divider', py: 1.25, pl: 0, width: '38%' }}>
                    {k}
                  </TableCell>
                  <TableCell align="right" sx={{ borderColor: 'divider', py: 1.25, pr: 0, color: 'text.secondary' }}>
                    {v}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Grid>
      </Grid>

      <Dialog open={Boolean(lightbox)} onClose={() => setLightbox(null)} maxWidth="sm">
        {lightbox && (
          <DialogContent sx={{ p: 1.5, textAlign: 'center' }}>
            <Box
              component="img"
              src={lightbox.src}
              alt={lightbox.caption[lang]}
              sx={{ maxHeight: '78vh', maxWidth: '100%', borderRadius: 1, display: 'block', mx: 'auto' }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {lightbox.caption[lang]}
            </Typography>
          </DialogContent>
        )}
      </Dialog>
    </Container>
  )
}
