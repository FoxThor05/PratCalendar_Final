import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const Carregant = ({ missatge = 'Iniciant PratCalendar...' }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
        width: '100vw',
        gap: 3,
        bgcolor: 'background.default'
      }}
    >
      <CircularProgress size={60} thickness={4} />
      <Typography variant="h6" color="primary" fontWeight={500}>
        {missatge}
      </Typography>
    </Box>
  );
};

export default Carregant;