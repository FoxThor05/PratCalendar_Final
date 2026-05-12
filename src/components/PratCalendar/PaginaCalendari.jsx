import React, { useState, useEffect, useCallback } from 'react';
import { Box, Container, Paper } from '@mui/material';
import BarraNavegacio from './BarraNavegacio';
import CapcaleraCalendari from './CapcaleraCalendari';
import GridCalendari from './GridCalendari';
import DialegNotes from './DialegNotes';
import { useAuth } from '../../contexts/AuthContext';
import { obtenirDiesAmbNotes } from '../../services/notesService';

const PaginaCalendari = () => {
  const { user } = useAuth();
  const [dataMesMostrat, setDataMesMostrat] = useState(new Date());
  const [dataSeleccionada, setDataSeleccionada] = useState(null);
  const [dialegObert, setDialegObert] = useState(false);
  const [diesAmbNotes, setDiesAmbNotes] = useState([]);

  const carregarDiesAmbNotes = useCallback(async () => {
    if (!user) return;
    try {
      const dies = await obtenirDiesAmbNotes(user.uid);
      setDiesAmbNotes(dies);
    } catch (error) {
      console.error("Error al carregar dies amb notes:", error);
    }
  }, [user]);

  useEffect(() => {
    carregarDiesAmbNotes();
  }, [carregarDiesAmbNotes]);

  const handleSeleccionarDia = (dia) => {
    setDataSeleccionada(dia);
    setDialegObert(true);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <BarraNavegacio />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={0} sx={{ p: { xs: 2, md: 4 }, borderRadius: 4, border: '1px solid', borderColor: 'divider' }}>
          <CapcaleraCalendari 
            dataSeleccionada={dataMesMostrat} 
            alCanviarMes={setDataMesMostrat} 
          />
          <GridCalendari 
            dataSeleccionada={dataMesMostrat} 
            diesAmbNotes={diesAmbNotes}
            alSeleccionarDia={handleSeleccionarDia}
          />
        </Paper>
      </Container>

      <DialegNotes 
        obert={dialegObert} 
        alTancar={() => setDialegObert(false)} 
        data={dataSeleccionada}
        alActualitzar={carregarDiesAmbNotes}
      />
    </Box>
  );
};

export default PaginaCalendari;
