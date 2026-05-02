import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#31C3BD', // Cyan for X
    },
    secondary: {
      main: '#F2B137', // Yellow/Orange for O
    },
    background: {
      default: '#1A2A33', // Dark Navy
      paper: '#1F3641',   // Lighter Navy for cards/board
    },
    text: {
      primary: '#A8BFC9',
      secondary: '#607680',
    },
  },
  typography: {
    fontFamily: '"Outfit", "Roboto", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 800,
      letterSpacing: '2px',
    },
    h4: {
      fontWeight: 700,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          borderRadius: 12,
          textTransform: 'uppercase',
          fontWeight: 700,
          boxShadow: 'inset 0 -4px 0 rgba(0,0,0,0.2)',
          ...(ownerState.variant === 'contained' && ownerState.color === 'primary' && {
            backgroundColor: '#31C3BD',
            '&:hover': {
              backgroundColor: '#65E9E4',
            },
          }),
          ...(ownerState.variant === 'contained' && ownerState.color === 'secondary' && {
            backgroundColor: '#F2B137',
            '&:hover': {
              backgroundColor: '#FFC860',
            },
          }),
        }),
      },
    },
  },
});
