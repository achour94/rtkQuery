import { createTheme } from '@mui/material/styles'

// Global MUI theme: customize palette, typography and component defaults here.
// Light and dark schemes follow the system preference.
export const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#1B2440' },
        background: { default: '#E8EDF2', paper: '#FFFFFF' },
        text: { primary: '#1B2440', secondary: '#4C5672' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#F0BC4A' },
        background: { default: '#1B2440', paper: '#26304F' },
        text: { primary: '#EEF2F8', secondary: '#B4BED6' },
      },
    },
  },
  typography: {
    h1: {
      fontFamily: '"Archivo Narrow", sans-serif',
      fontSize: '3rem',
      fontWeight: 700,
      lineHeight: 1.1,
    },
    button: { textTransform: 'none' },
  },
})
