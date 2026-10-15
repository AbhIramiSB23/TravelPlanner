import React from 'react';
import { Box, Container, Grid, Typography, Link as MuiLink, IconButton, Divider } from '@mui/material';
import { Link } from 'react-router-dom';
import ExploreIcon from '@mui/icons-material/Explore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import GitHubIcon from '@mui/icons-material/GitHub';
import FlightIcon from '@mui/icons-material/Flight';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        backgroundColor: '#FFFFFF',
        borderTop: '1px solid rgba(226, 232, 240, 0.8)',
        pt: { xs: 6, md: 8 },
        pb: 4,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: 'linear-gradient(90deg, #8B5CF6 0%, #EC4899 35%, #FB923C 70%, #3B82F6 100%)',
        },
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 5 }}>
          {/* Brand info */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                }}
              >
                <ExploreIcon fontSize="small" />
              </Box>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 800,
                  fontSize: '1.25rem',
                  background: 'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Wanderlust
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.7, mb: 2.5, maxWidth: 320 }}>
              Plan, organize, and cherish your dream journeys. Designed with vibrant pastel aesthetics for travel enthusiasts across the world.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[
                { icon: <InstagramIcon fontSize="small" />, color: '#EC4899', bg: '#FDF2F8' },
                { icon: <TwitterIcon fontSize="small" />, color: '#3B82F6', bg: '#EFF6FF' },
                { icon: <GitHubIcon fontSize="small" />, color: '#8B5CF6', bg: '#F5F3FF' },
              ].map((s, idx) => (
                <IconButton
                  key={idx}
                  size="small"
                  sx={{
                    color: s.color,
                    backgroundColor: s.bg,
                    borderRadius: '10px',
                    transition: 'all 0.2s',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      backgroundColor: s.color,
                      color: 'white',
                    },
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Quick links */}
          <Grid item xs={6} sm={4} md={2.5}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1E293B', mb: 2, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.8rem' }}>
              Navigation
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
              <MuiLink component={Link} to="/home" sx={{ color: '#64748B', fontSize: '0.9rem', '&:hover': { color: '#8B5CF6' } }}>
                Dashboard
              </MuiLink>
              <MuiLink component={Link} to="/my-trip" sx={{ color: '#64748B', fontSize: '0.9rem', '&:hover': { color: '#8B5CF6' } }}>
                My Trips
              </MuiLink>
              <MuiLink component={Link} to="/create-trip" sx={{ color: '#64748B', fontSize: '0.9rem', '&:hover': { color: '#8B5CF6' } }}>
                Plan New Trip
              </MuiLink>
              <MuiLink component={Link} to="/" sx={{ color: '#64748B', fontSize: '0.9rem', '&:hover': { color: '#8B5CF6' } }}>
                Login
              </MuiLink>
            </Box>
          </Grid>

          {/* Popular Destinations */}
          <Grid item xs={6} sm={4} md={2.5}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1E293B', mb: 2, textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '0.8rem' }}>
              Destinations
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
              {['Kyoto, Japan', 'Santorini, Greece', 'Swiss Alps', 'Amalfi Coast, Italy', 'Banff, Canada'].map((dest) => (
                <Typography key={dest} variant="body2" sx={{ color: '#64748B', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 0.8 }}>
                  <FlightIcon sx={{ fontSize: 13, color: '#A78BFA', transform: 'rotate(45deg)' }} />
                  {dest}
                </Typography>
              ))}
            </Box>
          </Grid>

          {/* Travel Quote */}
          <Grid item xs={12} sm={4} md={3}>
            <Box
              sx={{
                p: 2.5,
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #F5F3FF 0%, #FDF2F8 100%)',
                border: '1px solid rgba(226, 232, 240, 0.7)',
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#7C3AED', mb: 1 }}>
                "To Travel is to Live"
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748B', fontSize: '0.84rem', fontStyle: 'italic', mb: 1.5 }}>
                Jobs fill your pocket, but adventures fill your soul. Start planning your next getaway today.
              </Typography>
              <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>
                — Hans Christian Andersen
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(226, 232, 240, 0.7)', my: 3 }} />

        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.85rem' }}>
            © {new Date().getFullYear()} Wanderlust Travel Planner. All rights reserved.
          </Typography>
          <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 0.5 }}>
            Crafted with <FavoriteIcon sx={{ fontSize: 15, color: '#EC4899' }} /> for passionate travelers
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;