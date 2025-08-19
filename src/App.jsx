import React, { useContext, useMemo } from 'react';
import Headers from './components/header/Header.jsx';
import Body from './components/body/Body.jsx';
import Footer from './components/footer/Footer.jsx';
import { HeaderProvider, HeaderContext } from './context/HeaderContext.jsx';
import { FooterProvider } from './context/FooterContext.jsx';  
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

function AppContent() {
  const { themeMode } = useContext(HeaderContext);

  // Dynamic theme generation based on header theme mode
  const muiTheme = useMemo(() => createTheme({
    palette: {
      mode: themeMode,
      background: {
        default: themeMode === 'dark' ? '#3a3939ff' : '#fff',
      },
    },
  }), [themeMode]);

  return (
    <MuiThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Headers />
      <Body />
      <Footer /> {/*  Footer will now get its color state from FooterContext */}
    </MuiThemeProvider>
  );
}

export default function App() {
  return (
    <HeaderProvider>
      <FooterProvider> {/* Wrap Footer context around app content */}
        <AppContent />
      </FooterProvider>
    </HeaderProvider>
  );
}
