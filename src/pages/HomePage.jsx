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
  Divider,
} from '@mui/material'
import { devices } from '../devices'

export default function HomePage({ t, lang, mode }) {
  const featured = devices[0]

  return (
    <Box>
      {/* Full-bleed dark indigo hero with angled device mockup */}
      <Box
        sx={{
          background:
            'radial-gradient(ellipse at 25% 30%, #2c387e 0%, #161b33 55%, #0d101b 100%)',
          color: '#ffffff',
          overflow: 'hidden',
          position: 'relative',
          pt: { xs: 7, md: 10 },
          pb: { xs: 7, md: 11 },
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Typography
                variant="h2"
                component="h1"
                sx={{
                  fontWeight: 300,
                  fontSize: { xs: 36, sm: 46, md: 54 },
                  lineHeight: 1.15,
                  mb: 2.5,
                }}
              >
                {t.brand}
              </Typography>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 300,
                  opacity: 0.88,
                  maxWidth: 520,
                  lineHeight: 1.5,
                  mb: 4,
                  fontSize: { xs: 16, md: 19 },
                }}
              >
                {t.heroLead}
              </Typography>
              <Stack direction="row" spacing={3} alignItems="center" flexWrap="wrap" useFlexGap>
                <Button
                  component={RouterLink}
                  to="/devices"
                  variant="contained"
                  sx={{
                    borderRadius: 9999,
                    px: 3.5,
                    py: 1.25,
                    bgcolor: '#ffffff',
                    color: '#1a237e',
                    fontWeight: 600,
                    fontSize: 13,
                    letterSpacing: 0.8,
                    '&:hover': { bgcolor: '#e8eaf6' },
                  }}
                >
                  {t.heroCtaPrimary}
                </Button>
                <Button
                  component={RouterLink}
                  to="/builds"
                  color="inherit"
                  sx={{
                    fontWeight: 500,
                    fontSize: 13,
                    letterSpacing: 0.8,
                    opacity: 0.9,
                    '&:hover': { opacity: 1, bgcolor: 'rgba(255,255,255,0.08)' },
                  }}
                >
                  {t.heroCtaSecondary}
                </Button>
              </Stack>
            </Grid>

            {/* Angled device peeking from bottom-right */}
            <Grid
              size={{ xs: 12, md: 5 }}
              sx={{
                display: 'flex',
                justifyContent: { xs: 'center', md: 'flex-end' },
                mb: { xs: -4, md: -11 },
              }}
            >
              <Box
                sx={{
                  width: { xs: 210, md: 255 },
                  p: '10px',
                  borderRadius: '28px',
                  bgcolor: '#11131a',
                  border: '2px solid rgba(159, 168, 218, 0.35)',
                  boxShadow: '-20px 24px 60px rgba(0, 0, 0, 0.65)',
                  transform: {
                    xs: 'none',
                    md: 'perspective(1100px) rotateY(-18deg) rotateX(8deg) rotateZ(-6deg) translateY(12px)',
                  },
                }}
              >
                <Box
                  component="img"
                  src="/screenshots/cactus/software_info.png"
                  alt="One UI Core 4.1 on Redmi 6A"
                  sx={{ width: '100%', display: 'block', borderRadius: '20px' }}
                />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Editorial Latest News / Latest Port strip (like lineageos.org) */}
      <Box
        sx={{
          bgcolor: mode === 'dark' ? '#171a21' : '#eef0f8',
          py: 5,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Container maxWidth="lg">
          <Typography variant="h4" sx={{ fontWeight: 300, mb: 2 }}>
            {lang === 'ru' ? 'Последние обновления' : 'Latest updates'}
          </Typography>
          <Box sx={{ mb: 1.5 }}>
            <Typography
              component={RouterLink}
              to={`/devices/${featured.id}`}
              variant="h5"
              sx={{
                fontWeight: 400,
                color: 'primary.main',
                textDecoration: 'none',
                '&:hover': { textDecoration: 'underline' },
              }}
            >
              One UI Core 4.1 (v8 PoC) — {featured.fullName} ({featured.codename})
            </Typography>
          </Box>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1.5 }} flexWrap="wrap" useFlexGap>
            <Chip label={featured.statusBadge[lang]} size="small" color="warning" />
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: 0.6 }}>
              2026-12-09 • ANDROID 12 • EROFS 1.72 GiB
            </Typography>
          </Stack>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 820 }}>
            {featured.overview[lang]}
          </Typography>
        </Container>
      </Box>

      {/* Clean 3-column editorial highlights (no heavy cards) */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          {t.highlights.map((h, i) => (
            <Grid size={{ xs: 12, md: 4 }} key={i}>
              <Typography variant="h6" fontWeight={500} gutterBottom>
                {h.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                {h.desc}
              </Typography>
            </Grid>
          ))}
        </Grid>
        <Divider sx={{ my: 5 }} />
        <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" flexWrap="wrap" useFlexGap>
          <Typography variant="body1" color="text.secondary">
            {lang === 'ru'
              ? 'Готовы посмотреть характеристики, список багов и инструкцию по прошивке?'
              : 'Ready to inspect hardware specs, known quirks, screenshots, and flashing steps?'}
          </Typography>
          <Button component={RouterLink} to={`/devices/${featured.id}`} variant="contained" size="medium">
            {t.openDeviceWiki}
          </Button>
        </Stack>
      </Container>
    </Box>
  )
}
