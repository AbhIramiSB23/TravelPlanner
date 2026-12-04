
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

const CATEGORIES = [
  'All',
  'Cultural',
  'Romantic',
  'Adventure',
  'Beach',
  'Nature',
];

const Home = () => {
  const navigate = useNavigate();

  const {
    trips = [],
    stats = {},
    resetDefaultTrips,
  } = useTrips();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  const safeTrips = Array.isArray(trips) ? trips : [];

  const upcomingTrips = safeTrips.filter(
    (trip) => String(trip.status || '').toLowerCase() === 'upcoming'
  );

  const totalBudget = safeTrips.reduce((total, trip) => {
    const budget = Number(trip.budget);
    return total + (Number.isFinite(budget) ? budget : 0);
  }, 0);

  const uniqueDestinations = new Set(
    safeTrips
      .map((trip) =>
        String(trip.destination || trip.title || trip.name || '')
          .trim()
          .toLowerCase()
      )
      .filter(Boolean)
  ).size;

  const filteredTrips = safeTrips.filter((trip) => {
    const category = String(
      trip.category || trip.style || ''
    ).toLowerCase();

    return (
      selectedCategory === 'All' ||
      category === selectedCategory.toLowerCase()
    );
  });

  return (
    <Box sx={{ py: { xs: 3, md: 5 }, minHeight: 'calc(100vh - 160px)' }}>
      <Container maxWidth="lg">
        <Box
          sx={{
            mb: { xs: 4, md: 6 },
            p: { xs: 3.5, sm: 5, md: 6 },
            borderRadius: { xs: '20px', md: '28px' },
            background:
              'linear-gradient(135deg, rgba(245,243,255,0.95) 0%, rgba(253,242,248,0.95) 50%, rgba(255,247,237,0.95) 100%)',
            border: '1px solid rgba(226,232,240,0.9)',
            boxShadow: '0 20px 40px -10px rgba(139,92,246,0.12)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: -40,
              right: -40,
              width: 220,
              height: 220,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, rgba(236,72,153,0.15) 0%, rgba(255,255,255,0) 70%)',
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
              background:
                'radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(255,255,255,0) 70%)',
              pointerEvents: 'none',
            }}
          />

          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 2,
                  py: 0.6,
                  mb: 2,
                  borderRadius: '999px',
                  backgroundColor: 'rgba(255,255,255,0.8)',
                  border: '1px solid rgba(139,92,246,0.2)',
                }}
              >
                <AutoAwesomeIcon sx={{ fontSize: 16, color: '#8B5CF6' }} />
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    color: '#7C3AED',
                    letterSpacing: '0.03em',
                  }}
                >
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
                    background:
                      'linear-gradient(135deg, #8B5CF6 0%, #EC4899 50%, #FB923C 100%)',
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
                  mb: 3,
                  lineHeight: 1.6,
                }}
              >
                Organize your dream destinations, track travel budgets,
                schedule itineraries, and keep all your memorable trips
                together in one sweet pastel dashboard.
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 2,
                  maxWidth: 540,
                  mb: 3.5,
                  p: 2.5,
                  borderRadius: '18px',
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.85), rgba(250,245,255,0.9))',
                  border: '1px solid rgba(196,181,253,0.5)',
                  boxShadow: '0 8px 24px rgba(139,92,246,0.07)',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <Box
                  sx={{
                    minWidth: 44,
                    height: 44,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '14px',
                    background: 'linear-gradient(135deg, #EDE9FE, #FCE7F3)',
                    color: '#8B5CF6',
                  }}
                >
                  <PublicOutlinedIcon />
                </Box>

                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 800, color: '#312E81', mb: 0.5 }}
                  >
                    Every trip tells a story ✨
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: '#64748B', lineHeight: 1.7, mb: 1.5 }}
                  >
                    Turn your travel dreams into memorable experiences.
                    Explore new destinations, organize your itineraries,
                    manage your budget, and make every journey uniquely yours.
                  </Typography>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {['✈ Explore', '📅 Organize', '♡ Make Memories'].map((item) => (
                      <Chip
                        key={item}
                        label={item}
                        size="small"
                        sx={{
                          backgroundColor: '#FFFFFF',
                          color: '#7C3AED',
                          border: '1px solid #EDE9FE',
                          fontWeight: 600,
                          fontSize: '0.75rem',
                        }}
                      />
                    ))}
                  </Box>

                  <Typography
                    variant="caption"
                    sx={{
                      display: 'block',
                      mt: 1.5,
                      color: '#9333EA',
                      fontStyle: 'italic',
                    }}
                  >
                    “Collect moments, not just miles.”
                  </Typography>
                </Box>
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
                    boxShadow: '0 10px 25px rgba(139,92,246,0.3)',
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
                    backgroundColor: 'rgba(255,255,255,0.8)',
                    color: '#475569',
                    '&:hover': {
                      borderColor: '#8B5CF6',
                      backgroundColor: '#FFFFFF',
                      color: '#7C3AED',
                    },
                  }}
                >
                  View All Trips ({safeTrips.length})
                </Button>

                <Tooltip title="Sample Trips Demonstration">
                  <IconButton
                    onClick={resetDefaultTrips}
                    sx={{
                      backgroundColor: 'rgba(255,255,255,0.7)',
                      border: '1px solid #E2E8F0',
                      borderRadius: '14px',
                      color: '#8B5CF6',
                      '&:hover': { backgroundColor: '#EDE9FE' },
                    }}
                  >
                    <RestartAltIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </Grid>

            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  backgroundColor: 'rgba(255,255,255,0.9)',
                  backdropFilter: 'blur(12px)',
                  borderRadius: '24px',
                  p: 3,
                  border: '1px solid rgba(255,255,255,0.8)',
                  boxShadow: '0 15px 35px -5px rgba(139,92,246,0.15)',
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 700,
                    color: '#8B5CF6',
                    mb: 1,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                  }}
                >
                  Next Expedition
                </Typography>

                {upcomingTrips.length > 0 ? (
                  <Box>
                    <Box
                      component="img"
                      src={upcomingTrips[0].image}
                      alt={
                        upcomingTrips[0].destination ||
                        upcomingTrips[0].title ||
                        'Upcoming trip'
                      }
                      sx={{
                        width: '100%',
                        height: 140,
                        objectFit: 'cover',
                        borderRadius: '14px',
                        mb: 1.5,
                      }}
                    />

                    <Typography
                      variant="h6"
                      sx={{
                        fontWeight: 800,
                        fontSize: '1.05rem',
                        color: '#1E293B',
                        mb: 0.5,
                      }}
                    >
                      {upcomingTrips[0].title ||
                        upcomingTrips[0].name ||
                        upcomingTrips[0].destination}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{ color: '#64748B', fontSize: '0.85rem', mb: 2 }}
                    >
                      📍 {upcomingTrips[0].destination || 'Destination not set'} •{' '}
                      {upcomingTrips[0].startDate || 'Date not set'}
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

        <Box sx={{ mb: { xs: 5, md: 7 } }}>
          <Box sx={{ mb: 3 }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                color: '#1E293B',
                fontSize: { xs: '1.4rem', sm: '1.8rem' },
              }}
            >
              Travel Statistics
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748B' }}>
              Snapshot of your active planning and completed expeditions
            </Typography>
          </Box>

          <Grid container spacing={3} alignItems="stretch">
            <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex' }}>
              <StatsCard
                title="Total Trips"
                value={stats.totalTrips ?? safeTrips.length}
                subtitle="All planned adventures"
                icon={<LuggageOutlinedIcon sx={{ fontSize: 28 }} />}
                color="purple"
                trend="All time"
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex' }}>
              <StatsCard
                title="Upcoming"
                value={upcomingTrips.length}
                subtitle="Ready to depart soon"
                icon={<EventAvailableOutlinedIcon sx={{ fontSize: 28 }} />}
                color="pink"
                trend="On track"
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex' }}>
              <StatsCard
                title="Total Budget"
                value={`₹${totalBudget.toLocaleString('en-IN')}`}
                subtitle="Across all itineraries"
                icon={<AttachMoneyOutlinedIcon sx={{ fontSize: 28 }} />}
                color="mint"
                trend="Estimated"
              />
            </Grid>

            <Grid item xs={12} sm={6} md={3} sx={{ display: 'flex' }}>
              <StatsCard
                title="Destinations"
                value={uniqueDestinations}
                subtitle="Unique world locations"
                icon={<PublicOutlinedIcon sx={{ fontSize: 28 }} />}
                color="peach"
                trend="Explored"
              />
            </Grid>
          </Grid>
        </Box>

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
              <Typography
                variant="h4"
                sx={{
                  fontWeight: 800,
                  color: '#1E293B',
                  fontSize: { xs: '1.4rem', sm: '1.8rem' },
                }}
              >
                Featured Itineraries
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748B' }}>
                Browse your itineraries with instant filter and view toggle
              </Typography>
            </Box>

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
                    backgroundColor:
                      viewMode === 'grid'
                        ? 'rgba(139,92,246,0.15)'
                        : 'transparent',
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
                    backgroundColor:
                      viewMode === 'table'
                        ? 'rgba(139,92,246,0.15)'
                        : 'transparent',
                    color: viewMode === 'table' ? '#7C3AED' : '#94A3B8',
                  }}
                >
                  <ViewListOutlinedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 1.2, flexWrap: 'wrap', mb: 4 }}>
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
                    boxShadow: isSelected
                      ? '0 6px 16px rgba(139,92,246,0.25)'
                      : '0 2px 6px rgba(0,0,0,0.02)',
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

          {filteredTrips.length > 0 ? (
            viewMode === 'grid' ? (
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: 'minmax(0, 1fr)',
                    sm: 'repeat(2, minmax(0, 1fr))',
                    md: 'repeat(3, minmax(0, 1fr))',
                  },
                  gap: 3,
                  alignItems: 'stretch',
                  width: '100%',
                }}
              >
                {filteredTrips.map((trip) => (
                  <Box
                    key={trip.id}
                    sx={{
                      display: 'flex',
                      width: '100%',
                      minWidth: 0,
                      alignItems: 'stretch',
                      '& > *': {
                        width: '100%',
                        minWidth: 0,
                        height: '100%',
                      },
                    }}
                  >
                    <TripCard trip={trip} />
                  </Box>
                ))}
              </Box>
            ) : (
              <TripTable trips={filteredTrips} />
            )
          ) : (
            <Box
              sx={{
                py: 6,
                px: 2,
                textAlign: 'center',
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '20px',
              }}
            >
              <SearchIcon sx={{ fontSize: 42, color: '#A78BFA', mb: 1 }} />
              <Typography
                variant="h6"
                sx={{ fontWeight: 800, color: '#1E293B', mb: 1 }}
              >
                No trips found
              </Typography>
              <Typography variant="body2" sx={{ color: '#64748B', mb: 2 }}>
                No trips match this category. Try selecting another category.
              </Typography>
              <Button
                onClick={() => setSelectedCategory('All')}
                sx={{ color: '#7C3AED', fontWeight: 700 }}
              >
                Clear Filters
              </Button>
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
