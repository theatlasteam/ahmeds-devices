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
        elevation={0}
        color="default"
        sx={{
          bgcolor: mode === 'dark' ? '#1a1d24' : '#ffffff',
          borderBottom: 1,
          borderColor: 'divider',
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
                color: 'primary.main',
                textDecoration: 'none',
                mr: 'auto',
              }}
            >
              <MemoryIcon fontSize="medium" />
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 500,
                  letterSpacing: 1.4,
                  textTransform: 'uppercase',
                  fontSize: 16,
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
                    color: isActive(item.to) ? 'primary.main' : 'text.secondary',
                    bgcolor: isActive(item.to)
                      ? mode === 'dark'
                        ? 'rgba(121, 134, 203, 0.14)'
                        : 'rgba(63, 81, 181, 0.08)'
                      : 'transparent',
                    '&:hover': {
                      color: 'primary.main',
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
                sx={{ color: 'text.secondary' }}
              >
                {mode === 'light' ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" />}
              </IconButton>
            </Tooltip>

            <Button
              size="small"
              onClick={() => setLang((l) => (l === 'en' ? 'ru' : 'en'))}
              sx={{
                minWidth: 42,
                fontWeight: 600,
                fontSize: 12,
                color: 'text.secondary',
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
            main: mode === 'dark' ? '#7986cb' : '#3949ab',
            dark: '#283593',
          },
          secondary: {
            main: '#ff8f00',
          },
          background: {
            default: mode === 'dark' ? '#121417' : '#ffffff',
            paper: mode === 'dark' ? '#1b1e23' : '#f7f8fa',
          },
        },
        shape: { borderRadius: 4 },
        typography: {
          fontFamily: "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          h1: { fontWeight: 300 },
          h2: { fontWeight: 300 },
          h3: { fontWeight: 300 },
          h4: { fontWeight: 300 },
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
