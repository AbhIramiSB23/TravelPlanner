
import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Chip,
  useMediaQuery,
  useTheme,
} from '@mui/material';

import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import LuggageOutlinedIcon from '@mui/icons-material/LuggageOutlined';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined';
import ExploreIcon from '@mui/icons-material/Explore';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';

import { useTrips } from '../context/TripContext';

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const navigate = useNavigate();
  const location = useLocation();

  const { trips = [] } = useTrips();

  const handleDrawerToggle = () => {
    setMobileOpen((previous) => !previous);
  };

  const navItems = [

    
    {
      label: 'Home',
      path: '/home',
      icon: <DashboardOutlinedIcon fontSize="small" />,
    },
    {
      label: 'My Trips',
      path: '/my-trip',
      icon: <LuggageOutlinedIcon fontSize="small" />,
      badge: trips.length,
    },
    {
      label: 'Plan Trip',
      path: '/create-trip',
      icon: <AddCircleOutlineIcon fontSize="small" />,
    },
    
  ];

  const drawerContent = (
    <Box
      sx={{
        width: 280,
        p: 3,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 3,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              boxShadow: '0 4px 12px rgba(139,92,246,0.3)',
            }}
          >
            <FlightTakeoffIcon fontSize="small" />
          </Box>

          <Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 800, fontSize: '1.2rem', lineHeight: 1.1 }}
            >
              Wanderlust
            </Typography>

            <Typography variant="caption" color="text.secondary">
              Travel Planner
            </Typography>
          </Box>
        </Box>

        <IconButton onClick={handleDrawerToggle} size="small">
          <CloseIcon />
        </IconButton>
      </Box>

      <List sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                component={NavLink}
                to={item.path}
                onClick={handleDrawerToggle}
                sx={{
                  borderRadius: '12px',
                  backgroundColor: isActive
                    ? 'rgba(139,92,246,0.12)'
                    : 'transparent',
                  color: isActive ? '#7C3AED' : '#475569',
                  '&:hover': {
                    backgroundColor: 'rgba(139,92,246,0.08)',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    color: isActive ? '#8B5CF6' : '#64748B',
                    minWidth: 40,
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontSize: '0.95rem' }}
                />

                {item.badge !== undefined && (
                  <Chip
                    label={item.badge}
                    size="small"
                    sx={{
                      height: 22,
                      fontWeight: 700,
                      backgroundColor: isActive ? '#8B5CF6' : '#EDE9FE',
                      color: isActive ? 'white' : '#7C3AED',
                    }}
                  />
                )}
              </ListItemButton>
            </ListItem>
          );
        })}

        <ListItem disablePadding>
          <ListItemButton
            component={NavLink}
            to="/admin"
            onClick={handleDrawerToggle}
            sx={{
              borderRadius: '12px',
              color: location.pathname === '/admin' ? '#7C3AED' : '#475569',
              backgroundColor:
                location.pathname === '/admin'
                  ? 'rgba(139,92,246,0.12)'
                  : 'transparent',
            }}
          >
            <ListItemIcon sx={{ color: '#8B5CF6', minWidth: 40 }}>
              <AdminPanelSettingsOutlinedIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText primary="Admin Dashboard" />
          </ListItemButton>
        </ListItem>
      </List>

      <Box sx={{ mt: 'auto', pt: 2 }}>
        <Button
          fullWidth
          variant="contained"
          startIcon={<AddCircleOutlineIcon />}
          onClick={() => {
            navigate('/NewTrip');
            handleDrawerToggle();
          }}
          sx={{
            py: 1.2,
            background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
            color: 'white',
            fontWeight: 700,
            borderRadius: '14px',
            textTransform: 'none',
          }}
        >
          Plan New Adventure
        </Button>
      </Box>
    </Box>
  );

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(226,232,240,0.8)',
        color: '#1E293B',
      }}
    >
      <Toolbar
        sx={{
          justifyContent: 'space-between',
          height: 74,
          px: { xs: 2, sm: 4, md: 6 },
        }}
      >
        <Box
          component={NavLink}
          to="/home"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            textDecoration: 'none',
            color: 'inherit',
          }}
        >
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #8B5CF6, #EC4899, #FB923C)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              boxShadow: '0 8px 20px rgba(139,92,246,0.25)',
            }}
          >
            <ExploreIcon />
          </Box>

          <Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '1.2rem', sm: '1.35rem' },
                background: 'linear-gradient(135deg, #7C3AED, #DB2777)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Wanderlust
            </Typography>

            <Typography
              variant="caption"
              sx={{
                display: { xs: 'none', sm: 'block' },
                color: '#64748B',
                fontSize: '0.72rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                mt: -0.5,
              }}
            >
              Smart Travel Planner
            </Typography>
          </Box>
        </Box>

        {!isMobile && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <Button
                  key={item.label}
                  component={NavLink}
                  to={item.path}
                  startIcon={item.icon}
                  sx={{
                    px: 2,
                    py: 1,
                    borderRadius: '12px',
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? '#7C3AED' : '#475569',
                    backgroundColor: isActive
                      ? 'rgba(139,92,246,0.1)'
                      : 'transparent',
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor: 'rgba(139,92,246,0.08)',
                    },
                  }}
                >
                  {item.label}

                  {item.badge !== undefined && (
                    <Chip
                      label={item.badge}
                      size="small"
                      sx={{
                        ml: 1,
                        height: 20,
                        fontWeight: 700,
                        backgroundColor: isActive ? '#8B5CF6' : '#EDE9FE',
                        color: isActive ? 'white' : '#7C3AED',
                      }}
                    />
                  )}
                </Button>
              );
            })}
          </Box>
        )}

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          {!isMobile ? (
            <Button
              variant="contained"
              startIcon={<FlightTakeoffIcon />}
              onClick={() => navigate('/NewTrip')}
              sx={{
                borderRadius: '14px',
                px: 2.5,
                py: 1.1,
                fontWeight: 700,
                textTransform: 'none',
                background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                boxShadow: '0 6px 18px rgba(139,92,246,0.25)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #7C3AED, #DB2777)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              New Trip
            </Button>
          ) : (
            <IconButton
              onClick={handleDrawerToggle}
              sx={{
                color: '#7C3AED',
                backgroundColor: 'rgba(139,92,246,0.1)',
              }}
            >
              <MenuIcon />
            </IconButton>
          )}

          <IconButton
            component={NavLink}
            to="/admin"
            aria-label="Open admin dashboard"
            title="Admin Dashboard"
            sx={{ p: 0.3 }}
          >
            <Avatar
              alt="Admin Dashboard"
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
              sx={{
                width: 40,
                height: 40,
                border: '2px solid #EDE9FE',
                boxShadow: '0 4px 10px rgba(139,92,246,0.15)',
                transition: 'transform 0.2s ease',
                '&:hover': {
                  transform: 'scale(1.08)',
                  borderColor: '#A78BFA',
                },
              }}
            />
          </IconButton>
        </Box>
      </Toolbar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            borderTopLeftRadius: 20,
            borderBottomLeftRadius: 20,
            backgroundColor: '#FAF8FD',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </AppBar>
  );
};

export default Header;
