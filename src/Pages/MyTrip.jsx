
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Container,
  Box,
  Typography,
  TextField,
  InputAdornment,
  Grid,
  Button,
  Chip,
  MenuItem,
  IconButton,
  Tooltip,
  Paper,
} from '@mui/material';

import SearchIcon from '@mui/icons-material/Search';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import GridViewOutlinedIcon from '@mui/icons-material/GridViewOutlined';
import ViewListOutlinedIcon from '@mui/icons-material/ViewListOutlined';
import LuggageOutlinedIcon from '@mui/icons-material/LuggageOutlined';

import { useTrips } from '../context/TripContext';
import TripCard from '../Components/TripCard';
import TripTable from '../Components/TripTable';

const STATUS_FILTERS = ['All', 'Upcoming', 'Planning', 'Completed'];

const CATEGORY_FILTERS = [
  'All Categories',
  'Cultural',
  'Romantic',
  'Adventure',
  'Beach',
  'Nature',
  'City Break',
];

const MyTrip = () => {
  const navigate = useNavigate();

  const tripContext = useTrips() || {};
  const trips = Array.isArray(tripContext.trips)
    ? tripContext.trips
    : [];

  const [searchTerm, setSearchTerm] = useState('');
  const [appliedSearch, setAppliedSearch] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedCategory, setSelectedCategory] =
    useState('All Categories');

  const [sortBy, setSortBy] = useState('date-asc');
  const [viewMode, setViewMode] = useState('grid');

  // Search suggestions while typing
  const suggestions = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return [];

    return trips.filter((trip) => {
      const tripName = String(
        trip.title || trip.name || ''
      ).toLowerCase();

      const destination = String(
        trip.destination || ''
      ).toLowerCase();

      return (
        tripName.includes(search) ||
        destination.includes(search)
      );
    });
  }, [trips, searchTerm]);

  // Filter and sort trips
  const filteredAndSortedTrips = useMemo(() => {
    const search = appliedSearch.trim().toLowerCase();

    return trips
      .filter((trip) => {
        const tripName = String(
          trip.title || trip.name || ''
        ).toLowerCase();

        const destination = String(
          trip.destination || ''
        ).toLowerCase();

        const matchSearch =
          !search ||
          tripName.includes(search) ||
          destination.includes(search);

        const matchStatus =
          selectedStatus === 'All' ||
          String(trip.status || '').toLowerCase() ===
            selectedStatus.toLowerCase();

        const matchCategory =
          selectedCategory === 'All Categories' ||
          String(trip.category || trip.style || '').toLowerCase() ===
            selectedCategory.toLowerCase();

        return matchSearch && matchStatus && matchCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'date-asc') {
          return (
            new Date(a.startDate || 0) -
            new Date(b.startDate || 0)
          );
        }

        if (sortBy === 'date-desc') {
          return (
            new Date(b.startDate || 0) -
            new Date(a.startDate || 0)
          );
        }

        if (sortBy === 'budget-desc') {
          return Number(b.budget || 0) - Number(a.budget || 0);
        }

        if (sortBy === 'budget-asc') {
          return Number(a.budget || 0) - Number(b.budget || 0);
        }

        return 0;
      });
  }, [
    trips,
    appliedSearch,
    selectedStatus,
    selectedCategory,
    sortBy,
  ]);

  // Search button
  const handleSearch = () => {
    setAppliedSearch(searchTerm.trim());
    setShowSuggestions(false);
  };

  // Select a suggestion
  const handleSelectSuggestion = (trip) => {
    const value =
      trip.destination || trip.title || trip.name || '';

    setSearchTerm(value);
    setAppliedSearch(value);
    setShowSuggestions(false);
  };

  // Status filter
  const handleStatusChange = (status) => {
    setSelectedStatus(status);

    if (status === 'All') {
      setSearchTerm('');
      setAppliedSearch('');
      setSelectedCategory('All Categories');
      setShowSuggestions(false);
    }
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchTerm('');
    setAppliedSearch('');
    setSelectedStatus('All');
    setSelectedCategory('All Categories');
    setSortBy('date-asc');
    setShowSuggestions(false);
  };

  return (
    <Box
      sx={{
        py: { xs: 3, md: 5 },
        minHeight: 'calc(100vh - 160px)',
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            gap: 2,
            mb: 4,
          }}
        >
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: '#1E293B',
                fontSize: { xs: '1.8rem', sm: '2.3rem' },
                letterSpacing: '-0.02em',
              }}
            >
              My Travel Journeys
            </Typography>

            <Typography
              variant="body1"
              sx={{ color: '#64748B', mt: 0.5 }}
            >
              Manage, search, and view all your saved vacation itineraries
            </Typography>
          </Box>

          <Button
            variant="contained"
            startIcon={<AddCircleOutlineIcon />}
            onClick={() => navigate('/create-trip')}
            sx={{
              borderRadius: '14px',
              px: 3,
              py: 1.2,
              fontWeight: 700,
              background:
                'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
              boxShadow: '0 8px 20px rgba(139, 92, 246, 0.25)',
              '&:hover': {
                background:
                  'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            Create New Trip
          </Button>
        </Box>

        {/* Search and Filters */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 3 },
            borderRadius: '20px',
            backgroundColor: '#FFFFFF',
            border: '1px solid rgba(226, 232, 240, 0.8)',
            boxShadow: '0 8px 30px -4px rgba(139, 92, 246, 0.06)',
            mb: 4,
          }}
        >
          <Grid container spacing={2} alignItems="center">
            {/* Search with Suggestions */}
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  position: 'relative',
                  display: 'flex',
                  gap: 1,
                }}
              >
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Search destinations, trips..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setShowSuggestions(true);
                  }}
                  onFocus={() => setShowSuggestions(true)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSearch();
                    }

                    if (e.key === 'Escape') {
                      setShowSuggestions(false);
                    }
                  }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: '#8B5CF6' }} />
                      </InputAdornment>
                    ),
                  }}
                />

                <Button
                  variant="contained"
                  startIcon={<SearchIcon />}
                  onClick={handleSearch}
                  sx={{
                    px: 2.5,
                    borderRadius: '12px',
                    whiteSpace: 'nowrap',
                    fontWeight: 700,
                    background:
                      'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)',
                    boxShadow: '0 4px 12px rgba(139, 92, 246, 0.2)',
                    '&:hover': {
                      background:
                        'linear-gradient(135deg, #7C3AED 0%, #8B5CF6 100%)',
                    },
                  }}
                >
                  Search
                </Button>

                {/* Suggestion Dropdown */}
                {showSuggestions && searchTerm.trim() && (
                  <Paper
                    elevation={5}
                    sx={{
                      position: 'absolute',
                      top: 'calc(100% + 6px)',
                      left: 0,
                      right: 0,
                      zIndex: 20,
                      borderRadius: '12px',
                      overflow: 'hidden',
                      maxHeight: 260,
                      overflowY: 'auto',
                    }}
                  >
                    {suggestions.length > 0 ? (
                      suggestions.slice(0, 6).map((trip) => (
                        <Box
                          key={trip.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => handleSelectSuggestion(trip)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleSelectSuggestion(trip);
                            }
                          }}
                          sx={{
                            px: 2,
                            py: 1.5,
                            cursor: 'pointer',
                            borderBottom: '1px solid #F1F5F9',
                            '&:hover': {
                              backgroundColor: '#F5F3FF',
                            },
                          }}
                        >
                          <Typography
                            sx={{
                              fontWeight: 600,
                              color: '#1E293B',
                            }}
                          >
                            {trip.title || trip.name || trip.destination}
                          </Typography>

                          <Typography
                            variant="caption"
                            sx={{ color: '#64748B' }}
                          >
                            {trip.destination || 'Destination not specified'}
                          </Typography>
                        </Box>
                      ))
                    ) : (
                      <Typography sx={{ p: 2, color: '#64748B' }}>
                        No matching trips found
                      </Typography>
                    )}
                  </Paper>
                )}
              </Box>
            </Grid>

            {/* Category */}
            <Grid item xs={6} md={3}>
              <TextField
                fullWidth
                select
                size="small"
                label="Category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {CATEGORY_FILTERS.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            {/* Sort */}
            <Grid item xs={6} md={2.5}>
              <TextField
                fullWidth
                select
                size="small"
                label="Sort By"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <MenuItem value="date-asc">
                  Date (Earliest First)
                </MenuItem>
                <MenuItem value="date-desc">
                  Date (Latest First)
                </MenuItem>
                <MenuItem value="budget-desc">
                  Budget (High to Low)
                </MenuItem>
                <MenuItem value="budget-asc">
                  Budget (Low to High)
                </MenuItem>
              </TextField>
            </Grid>

            {/* View Toggle */}
            <Grid item xs={12} md={1.5}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: {
                    xs: 'flex-start',
                    md: 'flex-end',
                  },
                  gap: 0.5,
                }}
              >
                <Tooltip title="Card View">
                  <IconButton
                    size="small"
                    onClick={() => setViewMode('grid')}
                    sx={{
                      p: 1,
                      borderRadius: '10px',
                      backgroundColor:
                        viewMode === 'grid' ? '#F5F3FF' : 'transparent',
                      color:
                        viewMode === 'grid' ? '#8B5CF6' : '#94A3B8',
                      border:
                        viewMode === 'grid'
                          ? '1px solid #DDD6FE'
                          : '1px solid transparent',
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
                      p: 1,
                      borderRadius: '10px',
                      backgroundColor:
                        viewMode === 'table' ? '#F5F3FF' : 'transparent',
                      color:
                        viewMode === 'table' ? '#8B5CF6' : '#94A3B8',
                      border:
                        viewMode === 'table'
                          ? '1px solid #DDD6FE'
                          : '1px solid transparent',
                    }}
                  >
                    <ViewListOutlinedIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Grid>
          </Grid>

          {/* Status Filters */}
          <Box
            sx={{
              mt: 2.5,
              pt: 2,
              borderTop: '1px solid #F1F5F9',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              flexWrap: 'wrap',
            }}
          >
            <Typography
              variant="caption"
              sx={{
                color: '#94A3B8',
                fontWeight: 700,
                mr: 1,
                textTransform: 'uppercase',
              }}
            >
              Status:
            </Typography>

            {STATUS_FILTERS.map((status) => {
              const isSelected = selectedStatus === status;

              return (
                <Chip
                  key={status}
                  label={status}
                  size="small"
                  onClick={() => handleStatusChange(status)}
                  sx={{
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    backgroundColor: isSelected ? '#8B5CF6' : '#F8FAFC',
                    color: isSelected ? '#FFFFFF' : '#64748B',
                    border: isSelected
                      ? '1px solid #8B5CF6'
                      : '1px solid #E2E8F0',
                    '&:hover': {
                      backgroundColor: isSelected ? '#7C3AED' : '#EDE9FE',
                      color: isSelected ? '#FFFFFF' : '#7C3AED',
                    },
                  }}
                />
              );
            })}

            <Box sx={{ ml: 'auto' }}>
              <Typography
                variant="caption"
                sx={{ color: '#94A3B8', fontWeight: 600 }}
              >
                Showing <strong>{filteredAndSortedTrips.length}</strong> of{' '}
                {trips.length} trips
              </Typography>
            </Box>
          </Box>
        </Paper>

        {/* Trips Results */}
        {filteredAndSortedTrips.length === 0 ? (
          <Paper
            sx={{
              p: 8,
              textAlign: 'center',
              borderRadius: '24px',
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(226, 232, 240, 0.8)',
            }}
          >
            <Box
              sx={{
                width: 70,
                height: 70,
                borderRadius: '50%',
                backgroundColor: '#F5F3FF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                color: '#8B5CF6',
              }}
            >
              <LuggageOutlinedIcon sx={{ fontSize: 36 }} />
            </Box>

            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                color: '#1E293B',
                mb: 1,
              }}
            >
              No trips match your search
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color: '#64748B',
                maxWidth: 400,
                margin: '0 auto 24px',
              }}
            >
              Try adjusting your search terms, status filters, or category,
              or start by creating a new journey.
            </Typography>

            <Button
              variant="contained"
              onClick={resetFilters}
              sx={{
                borderRadius: '12px',
                background:
                  'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
                color: 'white',
                fontWeight: 700,
                px: 3,
              }}
            >
              Reset Filters
            </Button>
          </Paper>
        ) : viewMode === 'grid' ? (
          <Box
            sx={{
              width: '100%',
              display: 'grid',
              gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                sm: 'repeat(2, minmax(0, 1fr))',
                md: 'repeat(3, minmax(0, 1fr))',
              },
              gap: 3,
              alignItems: 'stretch',
            }}
          >
            {filteredAndSortedTrips.map((trip) => (
              <Box
                key={trip.id}
                sx={{
                  width: '100%',
                  minWidth: 0,
                  height: 480,
                  display: 'flex',
                  '& > *': {
                    width: '100%',
                    height: '100%',
                    minWidth: 0,
                  },
                }}
              >
                <TripCard trip={trip} />
              </Box>
            ))}
          </Box>
        ) : (
          <TripTable trips={filteredAndSortedTrips} />
        )}
      </Container>
    </Box>
  );
};

export default MyTrip;
