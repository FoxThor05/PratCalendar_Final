import React from 'react';
import { Box, Paper, Typography, Grid } from '@mui/material';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday,
} from 'date-fns';

const GridCalendari = ({ dataSeleccionada, diesAmbNotes, alSeleccionarDia }) => {
  const iniciMes = startOfMonth(dataSeleccionada);
  const fiMes = endOfMonth(dataSeleccionada);
  const iniciSetmana = startOfWeek(iniciMes, { weekStartsOn: 1 });
  const fiSetmana = endOfWeek(fiMes, { weekStartsOn: 1 });
  
  const diesMostrar = eachDayOfInterval({
    start: iniciSetmana,
    end: fiSetmana,
  });

  const diesSetmana = ['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'];

  const teDiesNotes = (data) => {
    const dataString = format(data, 'yyyy-MM-dd');
    return diesAmbNotes.includes(dataString);
  };

  return (
    <Box>
      <Grid container spacing={1} sx={{ mb: 2 }}>
        {diesSetmana.map((dia) => (
          <Grid item xs key={dia}>
            <Typography
              variant="subtitle2"
              align="center"
              color="text.secondary"
              fontWeight={600}
            >
              {dia}
            </Typography>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={1}>
        {diesMostrar.map((dia) => {
          const esMesActual = isSameMonth(dia, dataSeleccionada);
          const esAvui = isToday(dia);
          const teNotes = teDiesNotes(dia);

          return (
            <Grid item xs key={dia.toString()} sx={{ minWidth: '14%' }}>
              <Paper
                elevation={esAvui ? 4 : 0}
                sx={{
                  aspectRatio: '1',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: esMesActual ? 'pointer' : 'default',
                  position: 'relative',
                  borderRadius: 2,
                  backgroundColor: esAvui
                    ? 'primary.main'
                    : esMesActual
                    ? 'background.paper'
                    : 'transparent',
                  color: esAvui
                    ? 'primary.contrastText'
                    : esMesActual
                    ? 'text.primary'
                    : 'text.disabled',
                  border: esMesActual ? '1px solid' : 'none',
                  borderColor: 'divider',
                  '&:hover': esMesActual ? {
                    backgroundColor: esAvui
                      ? 'primary.dark'
                      : 'action.hover',
                    transform: 'translateY(-2px)',
                    transition: 'all 0.2s',
                    boxShadow: 2
                  } : {},
                }}
                onClick={() => esMesActual && alSeleccionarDia(dia)}
              >
                <Typography
                  variant="body1"
                  fontWeight={esAvui ? 700 : 500}
                >
                  {format(dia, 'd')}
                </Typography>
                
                {teNotes && (
                  <Box
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      backgroundColor: esAvui ? 'white' : 'secondary.main',
                      mt: 0.5,
                    }}
                  />
                )}
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default GridCalendari;