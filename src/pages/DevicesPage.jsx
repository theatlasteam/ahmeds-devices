import React, { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Container,
  Typography,
  TextField,
  Grid,
  Box,
  Chip,
  Stack,
  InputAdornment,
  Link,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { devices } from '../devices'

export default function DevicesPage({ t, lang }) {
  const [query, setQuery] = useState('')

  const filtered = devices.filter((d) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      d.fullName.toLowerCase().includes(q) ||
      d.codename.toLowerCase().includes(q) ||
      d.manufacturer.toLowerCase().includes(q) ||
      d.specs.soc.toLowerCase().includes(q)
    )
  })

  // Group devices by manufacturer (LineageOS Wiki style)
  const grouped = filtered.reduce((acc, dev) => {
    acc[dev.manufacturer] = acc[dev.manufacturer] || []
    acc[dev.manufacturer].push(dev)
    return acc
  }, {})

  return (
    <Container maxWidth="lg" sx={{ py: 5 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent="space-between"
        alignItems={{ xs: 'flex-start', sm: 'center' }}
        spacing={2}
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h3" sx={{ fontWeight: 300, fontSize: { xs: 30, md: 38 } }}>
            {t.navDevices}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {t.devicesLead}
          </Typography>
        </Box>

        <TextField
          variant="standard"
          placeholder={t.searchPlaceholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          sx={{ minWidth: { xs: '100%', sm: 280 } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
        />
      </Stack>

      {Object.keys(grouped).length === 0 ? (
        <Typography color="text.secondary">{t.noDevicesFound}</Typography>
      ) : (
        Object.entries(grouped).map(([brand, list]) => (
          <Box key={brand} sx={{ mb: 6 }}>
            <Typography variant="h4" sx={{ fontWeight: 300, mb: 0.5 }}>
              {brand}
            </Typography>
            <Link
              component="button"
              variant="body2"
              underline="hover"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              sx={{ mb: 2, display: 'inline-block', fontSize: 13 }}
            >
              ▲ Top
            </Link>

            <Grid container spacing={3}>
              {list.map((dev) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={dev.id}>
                  <Box
                    component={RouterLink}
                    to={`/devices/${dev.id}`}
                    sx={{
                      display: 'block',
                      textDecoration: 'none',
                      color: 'inherit',
                      bgcolor: 'background.paper',
                      border: 1,
                      borderColor: 'divider',
                      borderRadius: 1,
                      p: 2.5,
                      transition: 'box-shadow 0.15s ease, border-color 0.15s ease',
                      '&:hover': {
                        borderColor: 'primary.main',
                        boxShadow: 2,
                      },
                      '&:hover .dev-title': { textDecoration: 'underline' },
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        mb: 2,
                      }}
                    >
                      <Box
                        component="img"
                        src={dev.image}
                        alt={dev.fullName}
                        sx={{
                          height: 180,
                          objectFit: 'contain',
                        }}
                      />
                    </Box>
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                      <Typography
                        className="dev-title"
                        variant="subtitle1"
                        color="primary"
                        fontWeight={500}
                      >
                        {dev.name}
                      </Typography>
                      <Chip label={dev.statusBadge[lang]} size="small" color="warning" sx={{ height: 20, fontSize: 11 }} />
                    </Stack>
                    <Typography variant="body2" color="text.secondary">
                      codename: {dev.codename}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                      {dev.specs.soc} • {dev.specs.ram}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        ))
      )}
    </Container>
  )
}
