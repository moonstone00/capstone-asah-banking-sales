import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import CssBaseline from '@mui/material/CssBaseline';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';

// const theme = createTheme({
//   palette: {
//     mode: 'light', // atau 'dark'
//     primary: {
//       main: '#673ab7', // warna utama
//     },
//     secondary: {
//       main: '#f50057',
//     },
//   },
// });

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>,
);
