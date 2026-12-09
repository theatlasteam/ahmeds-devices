import React, { useState } from 'react'
import { Link as RouterLink, useParams } from 'react-router-dom'
import {
  Container,
  Typography,
  Box,
  Alert,
  Button,
  Link,
  Stack,
  Stepper,
  Step,
  StepButton,
} from '@mui/material'
import { devices } from '../devices'

export default function InstallGuidePage({ t, lang }) {
  const { id } = useParams()
  const dev = devices.find((d) => d.id === id) || devices[0]
  const steps = dev.installGuide[lang]
  const [activeStep, setActiveStep] = useState(0)

  const current = steps[activeStep]
  const isLast = activeStep === steps.length - 1

  return (
    <Container maxWidth="md" sx={{ py: 5 }}>
      <Link
        component={RouterLink}
        to={`/devices/${dev.id}`}
        underline="hover"
        sx={{ display: 'inline-block', mb: 2, fontSize: 14 }}
      >
        &lt; {lang === 'ru' ? 'Назад к обзору' : 'Back to the overview'}
      </Link>

      <Typography
        variant="h2"
        component="h1"
        sx={{ fontWeight: 300, fontSize: { xs: 32, md: 44 }, lineHeight: 1.15 }}
      >
        {lang === 'ru'
          ? `Установка One UI Core 4.1 на ${dev.fullName}`
          : `Install One UI Core 4.1 on ${dev.fullName}`}
      </Typography>
      <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
        {dev.codename}
      </Typography>

      <Alert
        severity="error"
        variant="filled"
        sx={{
          mb: 4,
          bgcolor: (theme) => (theme.palette.mode === 'dark' ? '#4a1d24' : '#ffebee'),
          color: (theme) => (theme.palette.mode === 'dark' ? '#f8d7da' : '#b71c1c'),
          border: 1,
          borderColor: (theme) => (theme.palette.mode === 'dark' ? '#7a2e39' : '#ef9a9a'),
        }}
      >
        <strong>{lang === 'ru' ? 'ВНИМАНИЕ:' : 'WARNING:'}</strong>{' '}
        {lang === 'ru'
          ? 'Эта инструкция предназначена для OneUI-Core-4.1-cactus-v8 (PoC). Следуйте каждому шагу точно. Не продолжайте, если шаг завершился ошибкой!'
          : 'The provided instructions are for OneUI-Core-4.1-cactus-v8 (PoC). Follow every section and step precisely. Do not continue after something fails!'}
      </Alert>

      <Stepper nonLinear activeStep={activeStep} alternativeLabel sx={{ mb: 4, display: { xs: 'none', sm: 'flex' } }}>
        {steps.map((s, idx) => (
          <Step key={s.title}>
            <StepButton onClick={() => setActiveStep(idx)}>{s.shortTitle}</StepButton>
          </Step>
        ))}
      </Stepper>

      <Typography variant="h4" sx={{ fontWeight: 300, mb: 2 }}>
        {current.title}
      </Typography>

      <Box
        component="ol"
        sx={{
          pl: 3,
          mb: 4,
          '& li': { mb: 1.25, fontSize: 15, lineHeight: 1.65 },
          '& code': {
            px: 0.7,
            py: 0.2,
            borderRadius: 0.75,
            bgcolor: 'action.hover',
            color: 'error.main',
            fontFamily: 'monospace',
            fontSize: 13.5,
          },
        }}
      >
        {current.items.map((item, idx) => (
          <li key={idx} dangerouslySetInnerHTML={{ __html: item }} />
        ))}
      </Box>

      <Stack direction="row" spacing={2} alignItems="center">
        {activeStep > 0 && (
          <Button
            variant="outlined"
            onClick={() => setActiveStep((s) => s - 1)}
            sx={{ borderRadius: 9999, px: 3 }}
          >
            {lang === 'ru' ? 'НАЗАД' : 'PREVIOUS'}
          </Button>
        )}

        {!isLast ? (
          <Button
            variant="contained"
            onClick={() => setActiveStep((s) => s + 1)}
            sx={{ borderRadius: 9999, px: 3.5, py: 1 }}
          >
            {lang === 'ru'
              ? `СЛЕДУЮЩИЙ ШАГ (${activeStep + 2}/${steps.length})`
              : `NEXT STEP (${activeStep + 2}/${steps.length})`}
          </Button>
        ) : (
          <Button
            component={RouterLink}
            to={`/devices/${dev.id}/builds`}
            variant="contained"
            sx={{ borderRadius: 9999, px: 3.5, py: 1 }}
          >
            {lang === 'ru' ? 'ПЕРЕЙТИ К ЗАГРУЗКАМ' : 'GO TO DOWNLOADS'}
          </Button>
        )}
      </Stack>
    </Container>
  )
}
