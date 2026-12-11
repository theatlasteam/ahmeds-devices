import React, { useState, useEffect, useMemo } from 'react'
import { HashRouter, Routes, Route, Link as RouterLink, useLocation } from 'react-router-dom'
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Tooltip,
  Stack,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import MemoryIcon from '@mui/icons-material/Memory'

import { translations } from './i18n'
import HomePage from './pages/HomePage'
import DevicesPage from './pages/DevicesPage'
import DeviceDetailPage from './pages/DeviceDetailPage'
import InstallGuidePage from './pages/InstallGuidePage'
import BuildsPage from './pages/BuildsPage'
import AboutPage from './pages/AboutPage'
import GsiPatcherPage from './pages/GsiPatcherPage'

function NavShell({ lang, setLang, mode, setMode }) {
  const t = translations[lang]
  const location = useLocation()
  const [drawerOpen, setDrawerOpen] = useState(false)

  const navItems = [
    { label: t.navDevices, to: '/devices' },
    { label: t.navBuilds, to: '/builds' },
    { label: t.navAbout, to: '/about' },
  ]

  const isActive = (path) => location.pathname.startsWith(path)

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <AppBar
        position="sticky"
        elevation={4}
        sx={{
          bgcolor: mode === 'dark' ? '#1f1f1f' : '#3f51b5',
          color: '#ffffff',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: 64, gap: 1 }}>
            <IconButton
              edge="start"
              onClick={() => setDrawerOpen(true)}
              sx={{ display: { md: 'none' } }}
              aria-label="menu"
            >
              <MenuIcon />
            </IconButton>

            <Box
              component={RouterLink}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.25,
                color: '#ffffff',
                textDecoration: 'none',
                mr: 'auto',
              }}
            >
              <MemoryIcon fontSize="medium" />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 500,
                  letterSpacing: 0.6,
                  fontSize: 18,
                }}
              >
                {t.brand}
              </Typography>
            </Box>

            <Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }}>
              {navItems.map((item) => (
                <Button
                  key={item.to}
                  component={RouterLink}
                  to={item.to}
                  color="inherit"
                  sx={{
                    px: 2,
                    fontSize: 13,
                    fontWeight: 500,
                    letterSpacing: 0.8,
                    color: '#ffffff',
                    opacity: isActive(item.to) ? 1 : 0.78,
                    borderBottom: isActive(item.to) ? '2px solid #03dac6' : '2px solid transparent',
                    borderRadius: 0,
                    '&:hover': {
                      opacity: 1,
                      bgcolor: 'rgba(255, 255, 255, 0.08)',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Stack>

            <Tooltip title={mode === 'light' ? 'Dark Mode' : 'Light Mode'}>
              <IconButton
                size="small"
                onClick={() => setMode((m) => (m === 'light' ? 'dark' : 'light'))}
                sx={{ color: '#ffffff' }}
              >
                {mode === 'light' ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
              </IconButton>
            </Tooltip>

            <Button
              size="small"
              onClick={() => setLang((l) => (l === 'en' ? 'ru' : 'en'))}
              sx={{
                minWidth: 42,
                fontWeight: 500,
                fontSize: 13,
                color: '#ffffff',
              }}
            >
              {lang === 'en' ? 'RU' : 'EN'}
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 240 }} role="presentation" onClick={() => setDrawerOpen(false)}>
          <Toolbar>
            <Typography variant="subtitle1" fontWeight={600} color="primary">
              {t.brand}
            </Typography>
          </Toolbar>
          <Divider />
          <List>
            <ListItemButton component={RouterLink} to="/" selected={location.pathname === '/'}>
              <ListItemText primary={t.navHome} />
            </ListItemButton>
            {navItems.map((item) => (
              <ListItemButton
                key={item.to}
                component={RouterLink}
                to={item.to}
                selected={isActive(item.to)}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage t={t} lang={lang} mode={mode} />} />
          <Route path="/devices" element={<DevicesPage t={t} lang={lang} />} />
          <Route path="/devices/:id" element={<DeviceDetailPage t={t} lang={lang} />} />
          <Route path="/devices/:id/install" element={<InstallGuidePage t={t} lang={lang} />} />
          <Route path="/devices/:id/builds" element={<BuildsPage t={t} lang={lang} />} />
          <Route path="/devices/:id/patcher" element={<GsiPatcherPage t={t} lang={lang} />} />
          <Route path="/builds" element={<BuildsPage t={t} lang={lang} />} />
          <Route path="/about" element={<AboutPage t={t} lang={lang} />} />
        </Routes>
      </Box>

      <Box
        component="footer"
        sx={{
          py: 3,
          px: 2,
          mt: 6,
          borderTop: 1,
          borderColor: 'divider',
          textAlign: 'center',
        }}
      >
        <Typography variant="body2" color="text.secondary">
          {t.footerText}
        </Typography>
      </Box>
    </Box>
  )
}

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')
  const [mode, setMode] = useState(() => localStorage.getItem('theme') || 'dark')

  useEffect(() => {
    localStorage.setItem('lang', lang)
  }, [lang])

  useEffect(() => {
    localStorage.setItem('theme', mode)
  }, [mode])

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: mode === 'dark' ? '#8c9eff' : '#3f51b5',
            dark: '#303f9f',
          },
          secondary: {
            main: mode === 'dark' ? '#03dac6' : '#00897b',
          },
          background: {
            default: mode === 'dark' ? '#121212' : '#fafafa',
            paper: mode === 'dark' ? '#1e1e1e' : '#ffffff',
          },
        },
        shape: { borderRadius: 4 },
        typography: {
          fontFamily: "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          h1: { fontWeight: 400 },
          h2: { fontWeight: 400 },
          h3: { fontWeight: 400 },
          h4: { fontWeight: 400 },
          button: {
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
          },
        },
        components: {
          MuiCard: {
            defaultProps: {
              elevation: 2,
            },
          },
          MuiChip: {
            styleOverrides: {
              root: {
                fontWeight: 500,
              },
            },
          },
        },
      }),
    [mode],
  )

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HashRouter>
        <NavShell lang={lang} setLang={setLang} mode={mode} setMode={setMode} />
      </HashRouter>
    </ThemeProvider>
  )
}
