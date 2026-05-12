import React from 'react';
import { Box, Typography, IconButton, Stack, Button } from '@mui/material';
import {
  ChevronLeft as IconaEsquerra,
  ChevronRight as IconaDreta,
  Today as IconaAvui,
} from '@mui/icons-material';
import { format, addMonths, subMonths } from 'date-fns';
import { ca } from 'date-fns/locale';

const CapcaleraCalendari = ({ dataSeleccionada, alCanviarMes }) => {
  const mesActualFormatat = format(dataSeleccionada, 'MMMM yyyy', { locale: ca });

  const anarMesAnterior = () => {
    alCanviarMes(subMonths(dataSeleccionada, 1));
  };

  const anarMesSeguent = () => {
    alCanviarMes(addMonths(dataSeleccionada, 1));
  };

  const anarAvui = () => {
    alCanviarMes(new Date());
  };

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      alignItems="center"
      justifyContent="space-between"
      sx={{ mb: 4, gap: 2 }}
    >
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700, textTransform: 'capitalize', color: 'primary.main' }}>
        {mesActualFormatat}
      </Typography>

      <Stack direction="row" spacing={1} alignItems="center">
        <IconButton onClick={anarMesAnterior} aria-label="mes anterior">
          <IconaEsquerra />
        </IconButton>
        
        <Button 
          variant="outlined" 
          startIcon={<IconaAvui />} 
          onClick={anarAvui}
          sx={{ borderRadius: 20, px: 3 }}
        >
          Avui
        </Button>
        
        <IconButton onClick={anarMesSeguent} aria-label="mes següent">
          <IconaDreta />
        </IconButton>
      </Stack>
    </Stack>
  );
};

export default CapcaleraCalendari;