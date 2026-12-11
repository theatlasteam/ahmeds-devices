import React from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Stack,
  Chip,
  Card,
  CardContent,
  CardActions,
  Divider,
  Paper,
} from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import GetAppIcon from '@mui/icons-material/GetApp'
import DevicesIcon from '@mui/icons-material/Devices'
import { devices } from '../devices'

export default function HomePage({ t, lang, mode }) {
  const isDark = mode === 'dark'

  return (
    <Box>
      {/* Classic Material Design 2 flat Indigo banner */}
      <Paper
        square
        elevation={2}
        sx={{
          bgcolor: isDark ? '#1a237e' : '#303f9f',
          color: '#ffffff',
          pt: { xs: 6, md: 9 },
          pb: { xs: 6, md: 9 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                variant="overline"
                sx={{
                  color: '#80cbc4',
                  fontWeight: 600,
                  letterSpacing: 1.5,
                  display: 'block',
                  mb: 1,
                }}
              >
                {lang === 'ru' ? 'USBoot (Android 16) • One UI Core 4.1' : 'USBoot (Android 16) • One UI Core 4.1'}
              </Typography>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontWeight: 400,
                  fontSize: { xs: 34, sm: 44, md: 52 },
                  lineHeight: 1.15,
                  mb: 2,
                }}
              >
                {t.brand}
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 300,
                  opacity: 0.9,
                  maxWidth: 540,
                  lineHeight: 1.55,
                  mb: 4,
                  fontSize: { xs: 16, md: 18 },
                }}
              >
                {t.heroLead}
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" useFlexGap>
                <Button
                  component={RouterLink}
                  to="/devices"
                  variant="contained"
                  color="secondary"
                  startIcon={<DevicesIcon />}
                  sx={{
                    px: 3,
                    py: 1.1,
                    color: '#000000',
                    fontWeight: 600,
                  }}
                >
                  {t.heroCtaPrimary}
                </Button>
                <Button
                  component={RouterLink}
                  to="/builds"
                  variant="outlined"
                  startIcon={<GetAppIcon />}
                  sx={{
                    px: 3,
                    py: 1.1,
                    color: '#ffffff',
                    borderColor: 'rgba(255,255,255,0.5)',
                    '&:hover': {
                      borderColor: '#ffffff',
                      bgcolor: 'rgba(255,255,255,0.08)',
                    },
                  }}
                >
                  {t.heroCtaSecondary}
                </Button>
              </Stack>
            </Grid>

            <Grid
              size={{ xs: 12, md: 5 }}
              sx={{
                display: 'flex',
                justifyContent: { xs: 'center', md: 'flex-end' },
              }}
            >
              <Paper
                elevation={8}
                sx={{
                  width: { xs: 200, md: 235 },
                  p: 1,
                  borderRadius: 3,
                  bgcolor: '#121212',
                }}
              >
                <Box
                  component="img"
                  src="/screenshots/cactus/software_info.png"
                  alt="One UI Core 4.1 on Redmi 6A"
                  sx={{ width: '100%', display: 'block', borderRadius: 2 }}
                />
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Paper>

      {/* Material 2 Device / Project Cards */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          spacing={1}
          sx={{ mb: 3 }}
        >
          <Typography variant="h4" sx={{ fontWeight: 400 }}>
            {lang === 'ru' ? 'Поддерживаемые устройства' : 'Supported Devices'}
          </Typography>
          <Button component={RouterLink} to="/devices" endIcon={<ArrowForwardIcon />} size="small">
            {lang === 'ru' ? 'Все устройства' : 'View all'}
          </Button>
        </Stack>

        <Grid container spacing={3}>
          {[...devices].reverse().map((dev) => {
            const isActiveDev = dev.statusType === 'active'
            return (
              <Grid size={{ xs: 12, md: 6 }} key={dev.id}>
                <Card
                  elevation={2}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'box-shadow 0.2s ease',
                    '&:hover': {
                      boxShadow: 6,
                    },
                  }}
                >
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Stack direction="row" spacing={2.5} alignItems="center" sx={{ mb: 2 }}>
                      <Box
                        component="img"
                        src={dev.image}
                        alt={dev.fullName}
                        sx={{
                          width: 68,
                          height: 84,
                          objectFit: 'contain',
                          flexShrink: 0,
                        }}
                      />
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="h5" sx={{ fontWeight: 500 }}>
                          {dev.fullName}
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 0.75 }} flexWrap="wrap" useFlexGap>
                          <Chip
                            label={dev.codename}
                            size="small"
                            variant="outlined"
                            sx={{ fontFamily: 'monospace', height: 24 }}
                          />
                          <Chip
                            label={dev.statusBadge[lang]}
                            size="small"
                            color={isActiveDev ? 'success' : 'warning'}
                            sx={{ height: 24 }}
                          />
                        </Stack>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.75 }}>
                          {dev.specs.soc}
                        </Typography>
                      </Box>
                    </Stack>

                    <Typography variant="subtitle2" color="primary" sx={{ mb: 1, fontWeight: 500 }}>
                      {dev.tagline[lang]}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                      {dev.overview[lang]}
                    </Typography>
                  </CardContent>
                  <Divider />
                  <CardActions sx={{ px: 2, py: 1.25 }}>
                    <Button component={RouterLink} to={`/devices/${dev.id}`} size="small" color="primary">
                      {t.openDeviceWiki}
                    </Button>
                    <Button component={RouterLink} to={`/devices/${dev.id}/builds`} size="small" color="primary">
                      {t.navBuilds}
                    </Button>
                    <Button component={RouterLink} to={`/devices/${dev.id}/install`} size="small" color="primary">
                      {lang === 'ru' ? 'Инструкция' : 'Install Guide'}
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            )
          })}
        </Grid>

        <Divider sx={{ my: 6 }} />

        {/* Material 2 Highlight Cards */}
        <Grid container spacing={3}>
          {t.highlights.map((h, i) => (
            <Grid size={{ xs: 12, md: 4 }} key={i}>
              <Card variant="outlined" sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight={500} gutterBottom>
                    {h.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                    {h.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
