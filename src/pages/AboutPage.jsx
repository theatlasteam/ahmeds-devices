import React from 'react'
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  Chip,
  Divider,
} from '@mui/material'
import { roadmap } from '../devices'

export default function AboutPage({ t, lang }) {
  const credits = [
    ['NipponGSI', 'One UI Core 4.1 (SM-M325FV) base image'],
    ['MysticGSI', 'VNDK 29 APEX & EROFS tooling'],
    ['dieD (4PDA)', 'ALPS vendor 0.6 & kernel 4.9.337-dieD-v1.1+'],
    ['OrangeFox Recovery', 'Flashing & MTP recovery environment'],
    ['Material UI (MUI)', 'Material Design 2 React component library'],
  ]

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight={500} gutterBottom>
        {t.aboutTitle}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        {t.aboutLead}
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card elevation={2} sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" color="primary" fontWeight={500} gutterBottom>
                {t.roadmapTitle}
              </Typography>
              <List disablePadding>
                {roadmap[lang].map((item, i) => (
                  <React.Fragment key={i}>
                    <ListItem disableGutters secondaryAction={<Chip label={item.status} size="small" color="primary" variant="outlined" />}>
                      <ListItemText primary={item.name} sx={{ pr: 12 }} />
                    </ListItem>
                    {i < roadmap[lang].length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card elevation={2} sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" color="primary" fontWeight={500} gutterBottom>
                {t.creditsTitle}
              </Typography>
              <List disablePadding>
                {credits.map(([title, desc], i) => (
                  <React.Fragment key={title}>
                    <ListItem disableGutters>
                      <ListItemText primary={title} secondary={desc} />
                    </ListItem>
                    {i < credits.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}
