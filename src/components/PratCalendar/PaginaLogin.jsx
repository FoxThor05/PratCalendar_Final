import React from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Stack,
  Button
} from '@mui/material';
import {
  CalendarMonth as IconaCalendari,
  Google as IconaGoogle,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

const PaginaLogin = () => {
  const { loginAmbGoogle } = useAuth();

  const handleLogin = async () => {
    try {
      await loginAmbGoogle();
    } catch (error) {
      console.error('Error en el login amb Google:', error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            borderRadius: 3,
            textAlign: 'center',
          }}
        >
          <Stack spacing={2} alignItems="center" mb={4}>
            <IconaCalendari
              sx={{
                fontSize: 80,
                color: 'primary.main',
              }}
            />
            <Typography variant="h3" component="h1" fontWeight={700}>
              PratCalendar
            </Typography>
            <Typography variant="h6" color="text.secondary">
              El teu calendari acadèmic personalitzat
            </Typography>
          </Stack>

          <Typography variant="body1" color="text.secondary" mb={4}>
            Organitza les teves tasques, apunts i esdeveniments diaris.
            Inicia sessió amb el teu compte de Google per començar.
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
            <Button
              variant="contained"
              startIcon={<IconaGoogle />}
              onClick={handleLogin}
              size="large"
              sx={{ 
                py: 1.5, 
                px: 4,
                backgroundColor: '#fff',
                color: '#757575',
                '&:hover': {
                  backgroundColor: '#f1f1f1',
                }
              }}
            >
              Inicia sessió amb Google
            </Button>
          </Box>

          <Typography variant="caption" color="text.secondary" sx={{ mt: 3, display: 'block' }}>
            En iniciar sessió, acceptes els nostres termes i condicions
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
};

export default PaginaLogin;
