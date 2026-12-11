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
  Card,
  CardActionArea,
  CardContent,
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
          <Typography variant="h3" sx={{ fontWeight: 400, fontSize: { xs: 30, md: 38 } }}>
            {t.navDevices}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            {t.devicesLead}
          </Typography>
        </Box>

        <TextField
          variant="outlined"
          size="small"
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
            <Typography variant="h4" sx={{ fontWeight: 400, mb: 0.5 }}>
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
                  <Card
                    elevation={2}
                    sx={{
                      height: '100%',
                      transition: 'box-shadow 0.2s ease',
                      '&:hover': { boxShadow: 6 },
                    }}
                  >
                    <CardActionArea
                      component={RouterLink}
                      to={`/devices/${dev.id}`}
                      sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}
                    >
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          height: 200,
                          p: 2,
                          bgcolor: 'action.hover',
                        }}
                      >
                        <Box
                          component="img"
                          src={dev.image}
                          alt={dev.fullName}
                          sx={{
                            maxHeight: 170,
                            maxWidth: '100%',
                            objectFit: 'contain',
                          }}
                        />
                      </Box>
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Stack direction="row" spacing={1} alignItems="center" flexWrap="wrap" useFlexGap sx={{ mb: 0.75 }}>
                          <Typography variant="h6" fontWeight={500} color="primary">
                            {dev.name}
                          </Typography>
                          <Chip
                            label={dev.statusBadge[lang]}
                            size="small"
                            color={dev.statusType === 'active' ? 'success' : 'warning'}
                            sx={{ height: 22, fontSize: 11 }}
                          />
                        </Stack>
                        <Typography variant="body2" color="text.secondary" sx={{ fontFamily: 'monospace', mb: 0.75 }}>
                          {dev.codename}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                          {dev.tagline[lang]}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                          {dev.specs.soc} • {dev.specs.ram}
                        </Typography>
                      </CardContent>
                    </CardActionArea>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        ))
      )}
    </Container>
  )
}
