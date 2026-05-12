import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { ca } from 'date-fns/locale';

import temaPratCalendar from './tema/temaPratCalendar';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import PaginaLogin from './components/PratCalendar/PaginaLogin';
import PaginaCalendari from './components/PratCalendar/PaginaCalendari';
import Carregant from './components/PratCalendar/Carregant';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <Carregant />;
  if (!user) return <Navigate to="/login" />;
  
  return children;
};

const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return <Carregant />;
  if (user) return <Navigate to="/calendari" />;
  
  return children;
};

function App() {
  return (
    <ThemeProvider theme={temaPratCalendar}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ca}>
        <AuthProvider>
          <Router>
            <Routes>
              <Route path="/login" element={
                <PublicRoute>
                  <PaginaLogin />
                </PublicRoute>
              } />
              <Route path="/calendari" element={
                <ProtectedRoute>
                  <PaginaCalendari />
                </ProtectedRoute>
              } />
              <Route path="/" element={<Navigate to="/calendari" />} />
            </Routes>
          </Router>
        </AuthProvider>
      </LocalizationProvider>
    </ThemeProvider>
  );
}

export default App;
