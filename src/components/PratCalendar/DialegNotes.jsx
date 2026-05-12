import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Typography,
  Divider,
  Box,
  CircularProgress
} from '@mui/material';
import { Delete as DeleteIcon, Add as AddIcon } from '@mui/icons-material';
import { format } from 'date-fns';
import { ca } from 'date-fns/locale';
import { obtenirNotesDia, afegirNota, eliminarNota } from '../../services/notesService';
import { useAuth } from '../../contexts/AuthContext';

const DialegNotes = ({ obert, alTancar, data, alActualitzar }) => {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [novaNota, setNovaNota] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (obert && data && user) {
      carregarNotes();
    }
  }, [obert, data, user]);

  const carregarNotes = async () => {
    setLoading(true);
    try {
      const dataString = format(data, 'yyyy-MM-dd');
      const dades = await obtenirNotesDia(user.uid, dataString);
      setNotes(dades);
    } catch (error) {
      console.error("Error carregar notes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAfegir = async () => {
    if (!novaNota.trim()) return;
    try {
      const dataString = format(data, 'yyyy-MM-dd');
      await afegirNota(user.uid, novaNota, dataString);
      setNovaNota('');
      await carregarNotes();
      alActualitzar();
    } catch (error) {
      console.error("Error afegir nota:", error);
    }
  };

  const handleEliminar = async (notaId) => {
    try {
      await eliminarNota(user.uid, notaId);
      await carregarNotes();
      alActualitzar();
    } catch (error) {
      console.error("Error eliminar nota:", error);
    }
  };

  return (
    <Dialog open={obert} onClose={alTancar} fullWidth maxWidth="sm">
      <DialogTitle sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>
        Notes per al {data ? format(data, "d 'de' MMMM", { locale: ca }) : ''}
      </DialogTitle>
      <DialogContent sx={{ mt: 2 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
              <TextField
                autoFocus
                fullWidth
                label="Nova nota"
                variant="outlined"
                value={novaNota}
                onChange={(e) => setNovaNota(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAfegir()}
              />
              <Button 
                variant="contained" 
                onClick={handleAfegir}
                startIcon={<AddIcon />}
              >
                Afegir
              </Button>
            </Box>

            <Divider sx={{ mb: 2 }} />

            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Notes existents:
            </Typography>

            {notes.length === 0 ? (
              <Typography variant="body2" color="text.disabled" sx={{ fontStyle: 'italic', textAlign: 'center', py: 2 }}>
                No hi ha notes per aquest dia.
              </Typography>
            ) : (
              <List>
                {notes.map((nota) => (
                  <ListItem
                    key={nota.id}
                    secondaryAction={
                      <IconButton edge="end" aria-label="delete" onClick={() => handleEliminar(nota.id)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    }
                    sx={{ bgcolor: 'action.hover', mb: 1, borderRadius: 1 }}
                  >
                    <ListItemText primary={nota.contingut_text} />
                  </ListItem>
                ))}
              </List>
            )}
          </>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={alTancar} color="primary">Tancar</Button>
      </DialogActions>
    </Dialog>
  );
};

export default DialegNotes;
