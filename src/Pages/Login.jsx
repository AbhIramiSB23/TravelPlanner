import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Alert,
  InputAdornment,
} from '@mui/material';
import ExploreIcon from '@mui/icons-material/Explore';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import LoginIcon from '@mui/icons-material/Login';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';

const Login = () => {
  const navigate = useNavigate();

  // Form states for Username and Password
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  // Handle Login submission
  const handleLogin = (e) => {
    e.preventDefault();

    // Check that both fields are not empty
    if (!username.trim() || !password.trim()) {
      setErrorMessage('Please enter both Username and Password.');
      return;
    }

    // Clear error message and navigate directly to Home page
    setErrorMessage('');
    navigate('/home');
  };

  return (
    <Box
      sx={{
        py: { xs: 6, md: 10 },
        minHeight: 'calc(100vh - 160px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            borderRadius: '28px',
            p: { xs: 3, sm: 5 },
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(226, 232, 240, 0.9)',
            boxShadow: '0 20px 45px -10px rgba(139, 92, 246, 0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative Top Accent Gradient */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: 5,
              background: 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 50%, #FB923C 100%)',
            }}
          />

          {/* Header & Branding */}
          <Box sx={{ textAlign: 'center', mb: 4, mt: 1 }}>
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: '18px',
                background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 50%, #FB923C 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                margin: '0 auto 16px',
                boxShadow: '0 10px 25px rgba(139, 92, 246, 0.3)',
              }}
            >
              <ExploreIcon sx={{ fontSize: 32 }} />
            </Box>

            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '1.75rem', sm: '2.1rem' },
                background: 'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 1,
              }}
            >
              Wanderlust
            </Typography>

            <Typography variant="body2" sx={{ color: '#64748B', maxWidth: 360, margin: '0 auto' }}>
              Welcome! Please log in with your credentials to access your personal travel planner.
            </Typography>
          </Box>

          {/* Validation Error Alert */}
          {errorMessage && (
            <Alert
              severity="error"
              sx={{
                mb: 3,
                borderRadius: '14px',
                fontWeight: 600,
              }}
            >
              {errorMessage}
            </Alert>
          )}

          {/* Login Form */}
          <Box component="form" onSubmit={handleLogin} noValidate sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            {/* Username Input */}
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#334155', mb: 0.8, fontSize: '0.88rem' }}>
                Username
              </Typography>
              <TextField
                fullWidth
                placeholder="Enter your username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineIcon sx={{ color: '#8B5CF6' }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {/* Password Input */}
            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#334155', mb: 0.8, fontSize: '0.88rem' }}>
                Password
              </Typography>
              <TextField
                fullWidth
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlinedIcon sx={{ color: '#EC4899' }} />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {/* Login Button */}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              size="large"
              startIcon={<LoginIcon />}
              sx={{
                mt: 1.5,
                py: 1.4,
                borderRadius: '14px',
                fontWeight: 700,
                fontSize: '1rem',
                background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
                boxShadow: '0 8px 24px rgba(139, 92, 246, 0.28)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 12px 28px rgba(139, 92, 246, 0.38)',
                },
              }}
            >
              Log In
            </Button>
          </Box>

          {/* Quick Demo Helper Notice */}
          <Box
            sx={{
              mt: 4,
              p: 2,
              borderRadius: '16px',
              backgroundColor: '#F8FAFC',
              border: '1px dashed #CBD5E1',
              textAlign: 'center',
            }}
          >
            <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600, display: 'block' }}>
              💡 <strong>Frontend Demo:</strong> Enter any username and password to proceed to your Home travel dashboard.
            </Typography>
          </Box>
        </Card>
      </Container>
    </Box>
  );
};

export default Login;