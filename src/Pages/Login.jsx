
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton
} from '@mui/material';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username.trim() && password.trim()) {
      navigate('/home');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 2,
        background: 'linear-gradient(135deg, #f4efff, #fff0f7)'
      }}
    >
      <Paper
        elevation={0}
        sx={{
          display: 'flex',
          width: '100%',
          maxWidth: 850,
          minHeight: { md: 490 },
          overflow: 'hidden',
          borderRadius: 4,
          border: '1px solid rgba(255,255,255,0.8)',
          boxShadow: '0 18px 50px rgba(95,55,150,0.13)'
        }}
      >
        {/* Left side */}
        <Box
          sx={{
            flex: 1,
            display: { xs: 'none', md: 'flex' },
            flexDirection: 'column',
            justifyContent: 'space-between',
            p: 4,
            color: 'white',
            background:
              'linear-gradient(145deg, #7c3aed, #a855f7, #ec4899)'
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: '-0.5px'
              }}
            >
              ✈ Travel Planner
            </Typography>

            <Typography
              sx={{
                mt: 5,
                fontSize: 32,
                lineHeight: 1.25,
                fontWeight: 800,
                letterSpacing: '-0.6px'
              }}
            >
              Your next
              <br />
              adventure
              <br />
              starts here.
            </Typography>

            <Typography
              sx={{
                mt: 2,
                maxWidth: 290,
                fontSize: 13,
                lineHeight: 1.9,
                color: 'rgba(255,255,255,0.88)'
              }}
            >
              Discover new places, organise your trips, and
              create unforgettable travel memories.
            </Typography>

            <Box
              sx={{
                mt: 3,
                p: 2,
                textAlign: 'center',
                borderRadius: 3,
                background: 'rgba(255,255,255,0.13)',
                border: '1px solid rgba(255,255,255,0.15)'
              }}
            >
              <Typography sx={{ fontSize: 35 }}>
                🌍 ✈️ 🏝️
              </Typography>

              <Typography fontWeight={700} fontSize={13} sx={{ mt: 0.5 }}>
                Explore. Dream. Discover.
              </Typography>
            </Box>
          </Box>

          <Typography sx={{ fontSize: 11, opacity: 0.8 }}>
            Your journey. Your memories. Your story.
          </Typography>
        </Box>

        {/* Right side login form */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            p: { xs: 3, sm: 4, md: 4 },
            backgroundColor: '#ffffff'
          }}
        >
          <Box sx={{ width: '100%', maxWidth: 340 }}>
            <Box
              sx={{
                width: 46,
                height: 46,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 2.5,
                color: 'white',
                fontSize: 23,
                background: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
                boxShadow: '0 5px 12px rgba(139,92,246,0.2)',
                mb: 2
              }}
            >
              ✈
            </Box>

            <Typography
              sx={{
                color: '#251b38',
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: '-0.7px'
              }}
            >
              Welcome back!
            </Typography>

            <Typography
              sx={{
                color: '#898296',
                mt: 1,
                mb: 3,
                fontSize: 13,
                lineHeight: 1.7
              }}
            >
              Sign in to plan your next adventure.
            </Typography>

            <Box component="form" onSubmit={handleLogin}>
              <Typography
                sx={{
                  mb: 1,
                  color: '#302744',
                  fontWeight: 700,
                  fontSize: 13
                }}
              >
                Username
              </Typography>

              <TextField
                fullWidth
                size="small"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
                sx={{
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    backgroundColor: '#faf9fc',
                    fontSize: 13,
                    '& fieldset': {
                      borderColor: '#e9e4f0'
                    },
                    '&:hover fieldset': {
                      borderColor: '#c4b5fd'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#8b5cf6'
                    }
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Box component="span" sx={{ fontSize: 15 }}>
                        👤
                      </Box>
                    </InputAdornment>
                  )
                }}
              />

              <Typography
                sx={{
                  mb: 1,
                  color: '#302744',
                  fontWeight: 700,
                  fontSize: 13
                }}
              >
                Password
              </Typography>

              <TextField
                fullWidth
                size="small"
                placeholder="Enter your password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
                sx={{
                  mb: 2.5,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    backgroundColor: '#faf9fc',
                    fontSize: 13,
                    '& fieldset': {
                      borderColor: '#e9e4f0'
                    },
                    '&:hover fieldset': {
                      borderColor: '#c4b5fd'
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#8b5cf6'
                    }
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Box component="span" sx={{ fontSize: 15 }}>
                        🔒
                      </Box>
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label="Show or hide password"
                      >
                        <Box component="span" sx={{ fontSize: 15 }}>
                          {showPassword ? '🙈' : '👁️'}
                        </Box>
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{
                  py: 1.25,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontSize: 14,
                  fontWeight: 700,
                  background: 'linear-gradient(90deg, #8b5cf6, #ec4899)',
                  boxShadow: '0 7px 16px rgba(139,92,246,0.2)',
                  transition: '0.25s',
                  '&:hover': {
                    background: 'linear-gradient(90deg, #7c3aed, #db2777)',
                    transform: 'translateY(-1px)',
                    boxShadow: '0 9px 20px rgba(139,92,246,0.3)'
                  }
                }}
              >
                Login to your account →
              </Button>
            </Box>

            <Typography
              textAlign="center"
              sx={{
                mt: 3,
                color: '#a09aad',
                fontSize: 11
              }}
            >
              Your next adventure is just a step away ✨
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

export default Login;
