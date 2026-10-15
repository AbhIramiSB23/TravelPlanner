import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Button,
  Grid,
  Chip,
  IconButton,
  Tooltip,
  TextField,
  InputAdornment,
} from '@mui/material';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import LuggageOutlinedIcon from '@mui/icons-material/LuggageOutlined';
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';
import PublicOutlinedIcon from '@mui/icons-material/PublicOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ViewListOutlinedIcon from '@mui/icons-material/ViewListOutlined';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import SearchIcon from '@mui/icons-material/Search';

import { useTrips } from '../context/TripContext';
import StatsCard from '../Components/StatsCard';
import TripCard from '../Components/TripCard';
import TripTable from '../Components/TripTable';

const CATEGORIES = ['All', 'Cultural', 'Romantic', 'Adventure', 'Beach', 'Nature'];

const Home = () => {
  const navigate = useNavigate();
  const { trips, stats, resetDefaultTrips, showNotification } = useTrips();
  const [demoSearch, setDemoSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'table'

  const filteredTrips = trips.filter((trip) => {
    if (selectedCategory === 'All') return true;
    return trip.category === selectedCategory;
  });

  const upcomingTrips = trips.filter(t => t.status === 'Upcoming');

  return (
    <Box sx={{ py: { xs: 3, md: 5 }, minHeight: 'calc(100vh - 160px)' }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box
          sx={{
            mb: { xs: 4, md: 6 },
            p: { xs: 3.5, sm: 5, md: 6 },
            borderRadius: { xs: '20px', md: '28px' },
            background: 'linear-gradient(135deg, rgba(245, 243, 255, 0.95) 0%, rgba(253, 242, 248, 0.95) 50%, rgba(255, 247, 237, 0.95) 100%)',
            border: '1px solid rgba(226, 232, 240, 0.9)',
            boxShadow: '0 20px 40px -10px rgba(139, 92, 246, 0.12)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Decorative Elements */}
          <Box
            sx={{
              position: 'absolute',
              top: -40,
              right: -40,
              width: 220,
              height: 220,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, rgba(255,255,255,0) 70%)',
              pointerEvents: 'none',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: -60,
              left: '30%',
              width: 260,
              height: 260,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, rgba(255,255,255,0) 70%)',
              pointerEvents: 'none',
            }}
          />

          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2, py: 0.6, mb: 2, borderRadius: '999px', backgroundColor: 'rgba(255, 255, 255, 0.8)', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
                <AutoAwesomeIcon sx={{ fontSize: 16, color: '#8B5CF6' }} />
                <Typography variant="caption" sx={{ fontWeight: 700, color: '#7C3AED', letterSpacing: '0.03em' }}>
                  WANDERLUST ADVENTURE HUB
                </Typography>
              </Box>

              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: '2rem', sm: '2.6rem', md: '3.2rem' },
                  lineHeight: 1.15,
                  mb: 2,
                  color: '#1E293B',
                }}
              >
                Where will your next{' '}
                <Box
                  component="span"
                  sx={{
                    background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 50%, #FB923C 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  journey take you?
                </Box>
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#64748B',
                  fontSize: { xs: '0.95rem', md: '1.08rem' },
                  maxWidth: 580,
                  mb: 3.5,
                  lineHeight: 1.6,
                }}
              >
                Organize your dream destinations, track travel budgets, schedule itineraries, and keep all your memorable trips together in one sweet pastel dashboard.
              </Typography>

              {/* Search Box and Search Button (UI Demo Only) */}
              <Box
                sx={{
                  display: 'flex',
                  gap: 1.5,
                  maxWidth: 540,
                  mb: 3.5,
                  p: 0.8,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  borderRadius: '16px',
                  border: '1px solid rgba(226, 232, 240, 0.9)',
                  boxShadow: '0 4px 16px rgba(139, 92, 246, 0.08)',
                }}
              >
                <TextField
                  fullWidth
                  placeholder="Search destinations (e.g. Kyoto, Paris, Swiss Alps)..."
                  value={demoSearch}
                  onChange={(e) => setDemoSearch(e.target.value)}
                  variant="standard"
                  InputProps={{
                    disableUnderline: true,
                    startAdornment: (
                      <InputAdornment position="start" sx={{ pl: 1.5 }}>
                        <SearchIcon sx={{ color: '#8B5CF6' }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{ py: 0.5 }}
                />
                <Button
                  variant="contained"
                  startIcon={<SearchIcon />}
                  onClick={() => showNotification('UI Demo: Search button clicked. (No search or backend connected)', 'info')}
                  sx={{
                    px: 3,
                    borderRadius: '12px',
                    whiteSpace: 'nowrap',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
                    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.25)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)',
                    },
                  }}
                >
                  Search
                </Button>
              </Box>

              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<FlightTakeoffIcon />}
                  onClick={() => navigate('/create-trip')}
                  sx={{
                    borderRadius: '14px',
                    px: 3.5,
                    py: 1.3,
                    fontSize: '0.98rem',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
                    boxShadow: '0 10px 25px rgba(139, 92, 246, 0.3)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  Plan a Trip
                </Button>

                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => navigate('/my-trip')}
                  sx={{
                    borderRadius: '14px',
                    px: 3,
                    py: 1.3,
                    fontSize: '0.98rem',
                    fontWeight: 700,
                    borderColor: '#CBD5E1',
                    backgroundColor: 'rgba(255, 255, 255, 0.8)',
                    color: '#475569',
                    '&:hover': {
                      borderColor: '#8B5CF6',
                      backgroundColor: '#FFFFFF',
                      color: '#7C3AED',
                    },
                  }}
                >
                  View All Trips ({trips.length})
                </Button>

                <Tooltip title="Sample Trips Demonstration">
                  <IconButton
                    onClick={resetDefaultTrips}
                    sx={{
                      backgroundColor: 'rgba(255, 255, 255, 0.7)',
                      border: '1px solid #E2E8F0',
                      borderRadius: '14px',
                      color: '#8B5CF6',
                      '&:hover': {
                        backgroundColor: '#EDE9FE',
                      },
                    }}
                  >
                    <RestartAltIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Grid>

            {/* Hero Quick Preview Card */}
            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(12px)',
                  borderRadius: '24px',
                  p: 3,
                  border: '1px solid rgba(255, 255, 255, 0.8)',
                  boxShadow: '0 15px 35px -5px rgba(139, 92, 246, 0.15)',
                }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#8B5CF6', mb: 1, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Next Expedition
                </Typography>
                {upcomingTrips.length > 0 ? (
                  <Box>
                    <Box
                      component="img"
                      src={upcomingTrips[0].image}
                      alt={upcomingTrips[0].destination}
                      sx={{
                        width: '100%',
                        height: 140,
                        objectFit: 'cover',
                        borderRadius: '14px',
                        mb: 1.5,
                      }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.05rem', color: '#1E293B', mb: 0.5 }}>
                      {upcomingTrips[0].title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748B', fontSize: '0.85rem', mb: 2 }}>
                      📍 {upcomingTrips[0].destination} • {upcomingTrips[0].startDate}
                    </Typography>
                    <Button
                      fullWidth
                      variant="text"
                      endIcon={<ArrowForwardIcon fontSize="small" />}
                      onClick={() => navigate(`/trip-details/${upcomingTrips[0].id}`)}
                      sx={{
                        color: '#7C3AED',
                        fontWeight: 700,
                        backgroundColor: '#F5F3FF',
                        borderRadius: '10px',
                        '&:hover': { backgroundColor: '#EDE9FE' },
                      }}
                    >
                      View Itinerary
                    </Button>
                  </Box>
                ) : (
                  <Box sx={{ textAlign: 'center', py: 3 }}>
                    <Typography variant="body2" sx={{ color: '#64748B' }}>
                      No upcoming journeys yet.
                    </Typography>
                    <Button
                      size="small"
                      onClick={() => navigate('/create-trip')}
                      sx={{ mt: 1, color: '#8B5CF6', fontWeight: 700 }}
                    >
                      Schedule One Now
                    </Button>
                  </Box>
                )}
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* Dashboard Colorful Statistic Cards */}
        <Box sx={{ mb: { xs: 5, md: 7 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#1E293B', fontSize: { xs: '1.4rem', sm: '1.8rem' } }}>
                Travel Statistics
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748B' }}>
                Snapshot of your active planning and completed expeditions
              </Typography>
            </Box>
          </Box>

          <Grid container spacing={3}>
            {/* Total Trips */}
            <Grid item xs={12} sm={6} md={3}>
              <StatsCard
                title="Total Trips"
                value={stats.totalTrips}
                subtitle="All planned adventures"
                icon={<LuggageOutlinedIcon sx={{ fontSize: 28 }} />}
                color="purple"
                trend="All time"
              />
            </Grid>

            {/* Upcoming */}
            <Grid item xs={12} sm={6} md={3}>
              <StatsCard
                title="Upcoming"
                value={stats.upcomingTrips}
                subtitle="Ready to depart soon"
                icon={<EventAvailableOutlinedIcon sx={{ fontSize: 28 }} />}
                color="pink"
                trend="On track"
              />
            </Grid>

            {/* Total Budget */}
            <Grid item xs={12} sm={6} md={3}>
              <StatsCard
                title="Total Budget"
                value={`$${stats.totalBudget.toLocaleString()}`}
                subtitle="Across all itineraries"
                icon={<AttachMoneyOutlinedIcon sx={{ fontSize: 28 }} />}
                color="mint"
                trend="Estimated"
              />
            </Grid>

            {/* Visited / Destinations */}
            <Grid item xs={12} sm={6} md={3}>
              <StatsCard
                title="Destinations"
                value={stats.uniqueDestinations}
                subtitle="Unique world locations"
                icon={<PublicOutlinedIcon sx={{ fontSize: 28 }} />}
                color="peach"
                trend="Explored"
              />
            </Grid>
          </Grid>
        </Box>

        {/* Explore Journeys Section with Category Filter and View Toggle */}
        <Box sx={{ mb: 6 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', sm: 'center' },
              gap: 2,
              mb: 3.5,
            }}
          >
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 800, color: '#1E293B', fontSize: { xs: '1.4rem', sm: '1.8rem' } }}>
                Featured Itineraries
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748B' }}>
                Browse your itineraries with instant filter and view toggle
              </Typography>
            </Box>

            {/* View Mode Toggle */}
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                p: 0.5,
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}
            >
              <Tooltip title="Grid View">
                <IconButton
                  size="small"
                  onClick={() => setViewMode('grid')}
                  sx={{
                    borderRadius: '8px',
                    backgroundColor: viewMode === 'grid' ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                    color: viewMode === 'grid' ? '#7C3AED' : '#94A3B8',
                  }}
                >
                  <GridViewOutlinedIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Table View">
                <IconButton
                  size="small"
                  onClick={() => setViewMode('table')}
                  sx={{
                    borderRadius: '8px',
                    backgroundColor: viewMode === 'table' ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                    color: viewMode === 'table' ? '#7C3AED' : '#94A3B8',
                  }}
                >
                  <ViewListOutlinedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          {/* Category Filter Pills */}
          <Box
            sx={{
              display: 'flex',
              gap: 1.2,
              flexWrap: 'wrap',
              mb: 4,
            }}
          >
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <Chip
                  key={cat}
                  label={cat}
                  onClick={() => setSelectedCategory(cat)}
                  sx={{
                    px: 1,
                    py: 2.2,
                    fontSize: '0.86rem',
                    fontWeight: 700,
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    backgroundColor: isSelected ? '#8B5CF6' : '#FFFFFF',
                    color: isSelected ? '#FFFFFF' : '#475569',
                    border: isSelected ? '1px solid #8B5CF6' : '1px solid #E2E8F0',
                    boxShadow: isSelected ? '0 6px 16px rgba(139, 92, 246, 0.25)' : '0 2px 6px rgba(0,0,0,0.02)',
                    '&:hover': {
                      backgroundColor: isSelected ? '#7C3AED' : '#F5F3FF',
                      color: isSelected ? '#FFFFFF' : '#7C3AED',
                      borderColor: '#A78BFA',
                    },
                  }}
                />
              );
            })}
          </Box>

          {/* Content: Grid or Table */}
          {viewMode === 'grid' ? (
            <Grid container spacing={3.5}>
              {filteredTrips.map((trip) => (
                <Grid item xs={12} sm={6} md={4} key={trip.id}>
                  <TripCard trip={trip} />
                </Grid>
              ))}
            </Grid>
          ) : (
            <TripTable trips={filteredTrips} />
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default Home;