import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#8B5CF6',
      light: '#A78BFA',
      dark: '#7C3AED',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#EC4899',
      light: '#F472B6',
      dark: '#DB2777',
      contrastText: '#FFFFFF',
    },
    info: {
      main: '#3B82F6',
      light: '#60A5FA',
      dark: '#2563EB',
      contrastText: '#FFFFFF',
    },
    warning: {
      main: '#FB923C',
      light: '#FDBA74',
      dark: '#EA580C',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#10B981',
      light: '#34D399',
      dark: '#059669',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#F8F9FD',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1E293B',
      secondary: '#64748B',
    },
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    h1: {
      fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
      fontWeight: 700,
    },
    h2: {
      fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
      fontWeight: 700,
    },
    h3: {
      fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
      fontWeight: 700,
    },
    h4: {
      fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
      fontWeight: 600,
    },
    h5: {
      fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
      fontWeight: 600,
    },
    h6: {
      fontFamily: "'Outfit', 'Plus Jakarta Sans', sans-serif",
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '8px 20px',
          boxShadow: 'none',
          transition: 'all 0.25s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 20px -4px rgba(139, 92, 246, 0.3)',
          },
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #7C3AED 0%, #8B5CF6 100%)',
          },
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #DB2777 0%, #EC4899 100%)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          border: '1px solid rgba(226, 232, 240, 0.7)',
          boxShadow: '0 10px 30px -5px rgba(139, 92, 246, 0.07), 0 4px 6px -2px rgba(0, 0, 0, 0.02)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
          backgroundColor: '#FFFFFF',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          fontWeight: 600,
          fontSize: '0.78rem',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          backgroundColor: '#FAFAFC',
          transition: 'all 0.2s ease',
          '& fieldset': {
            borderColor: '#E2E8F0',
          },
          '&:hover fieldset': {
            borderColor: '#C4B5FD',
          },
          '&.Mui-focused': {
            backgroundColor: '#FFFFFF',
            '& fieldset': {
              borderColor: '#8B5CF6',
              borderWidth: 2,
            },
          },
        },
      },
    },
  },
});

export default theme;
