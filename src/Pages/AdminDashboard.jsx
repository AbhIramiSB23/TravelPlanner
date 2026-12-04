
import React, { useMemo, useState } from 'react';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  Grid,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';

import { useTrips } from '../context/TripContext';

const formatDate = (date) => {
  if (!date) return 'Not specified';

  const value = new Date(date);

  if (Number.isNaN(value.getTime())) return date;

  return value.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const AdminDashboard = () => {
  const { trips = [], loading, error } = useTrips();

  const [search, setSearch] = useState('');
  const [acceptedIds, setAcceptedIds] = useState([]);

  const filteredTrips = useMemo(() => {
    return trips
      .filter((trip) => {
        const searchText = search.toLowerCase();

        return [
          trip.customerName,
          trip.email,
          trip.phone,
          trip.destination,
          trip.title,
          trip.name,
        ].some((value) =>
          String(value || '').toLowerCase().includes(searchText)
        );
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
  }, [trips, search]);

  const totalBookings = trips.length;

  const totalTravelers = trips.reduce(
    (total, trip) =>
      total + Number(trip.travelers || trip.numberOfTravelers || 0),
    0
  );

  const totalBudget = trips.reduce(
    (total, trip) => total + Number(trip.budget || 0),
    0
  );

  const handleAccept = (trip) => {
    setAcceptedIds((previous) =>
      previous.includes(trip.id)
        ? previous
        : [...previous, trip.id]
    );
  };

  const summaryCards = [
    {
      title: 'Total Bookings',
      value: totalBookings,
      description: 'All travel bookings',
      symbol: '01',
      color: '#7c3aed',
      background: '#f3e8ff',
    },
    {
      title: 'Total Travelers',
      value: totalTravelers,
      description: 'People travelling',
      symbol: '02',
      color: '#0d9488',
      background: '#ccfbf1',
    },
    {
      title: 'Total Budget',
      value: `₹${totalBudget.toLocaleString('en-IN')}`,
      description: 'Combined trip budget',
      symbol: '03',
      color: '#db2777',
      background: '#fce7f3',
    },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: '#f8f7fc',
        py: { xs: 3, md: 5 },
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography
            sx={{
              color: '#7c3aed',
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: 2,
              mb: 1,
            }}
          >
            ADMIN PANEL
          </Typography>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
              color: '#201735',
              fontSize: { xs: 26, md: 34 },
              mb: 1,
            }}
          >
            Booking Management
          </Typography>

          <Typography sx={{ color: '#777185', fontSize: 14 }}>
            Manage customer bookings and review travel plans.
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
            {String(error)}
          </Alert>
        )}

        <Grid container spacing={2.5} sx={{ mb: 4 }}>
          {summaryCards.map((card) => (
            <Grid item xs={12} sm={6} md={4} key={card.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 4,
                  border: '1px solid #eee9f5',
                  background: '#ffffff',
                  height: '100%',
                  transition: '0.2s',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: '0 10px 28px rgba(45, 25, 75, 0.07)',
                  },
                }}
              >
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="space-between"
                  spacing={2}
                >
                  <Box>
                    <Typography
                      sx={{ color: '#777185', fontSize: 13, mb: 1 }}
                    >
                      {card.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: '#201735',
                        fontSize: { xs: 24, md: 28 },
                        fontWeight: 800,
                        overflowWrap: 'anywhere',
                      }}
                    >
                      {card.value}
                    </Typography>

                    <Typography
                      sx={{ color: '#9992a6', fontSize: 12, mt: 1 }}
                    >
                      {card.description}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      flexShrink: 0,
                      borderRadius: 3,
                      bgcolor: card.background,
                      color: card.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 15,
                      fontWeight: 800,
                    }}
                  >
                    {card.symbol}
                  </Box>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Paper
          elevation={0}
          sx={{
            borderRadius: 4,
            border: '1px solid #eee9f5',
            overflow: 'hidden',
          }}
        >
          <Box sx={{ p: { xs: 2, md: 3 } }}>
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              justifyContent="space-between"
              alignItems={{ xs: 'stretch', sm: 'center' }}
              spacing={2}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize: 21,
                    fontWeight: 800,
                    color: '#201735',
                  }}
                >
                  Customer Bookings
                </Typography>

                <Typography
                  sx={{ fontSize: 13, color: '#898294', mt: 0.5 }}
                >
                  View and manage all submitted trips.
                </Typography>
              </Box>

              <TextField
                size="small"
                placeholder="Search bookings..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                sx={{
                  width: { xs: '100%', sm: 280 },
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 3,
                    bgcolor: '#fbfaff',
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Typography
                        sx={{
                          color: '#8a7a9f',
                          fontSize: 13,
                          fontWeight: 600,
                        }}
                      >
                        Search
                      </Typography>
                    </InputAdornment>
                  ),
                }}
              />
            </Stack>
          </Box>

          <Divider sx={{ borderColor: '#f0edf5' }} />

          <Box sx={{ p: { xs: 2, md: 3 } }}>
            {loading ? (
              <Typography
                sx={{ textAlign: 'center', py: 6, color: '#777185' }}
              >
                Loading bookings...
              </Typography>
            ) : filteredTrips.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 7 }}>
                <Typography
                  sx={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: '#423653',
                    mb: 1,
                  }}
                >
                  No bookings found
                </Typography>

                <Typography sx={{ color: '#898294', fontSize: 14 }}>
                  Try another search or check back when bookings are added.
                </Typography>
              </Box>
            ) : (
              <Stack spacing={2.5}>
                {filteredTrips.map((trip) => {
                  const isAccepted = acceptedIds.includes(trip.id);

                  const customerName =
                    trip.customerName || trip.name || 'Guest Customer';

                  return (
                    <Paper
                      key={trip.id}
                      elevation={0}
                      sx={{
                        p: { xs: 2, md: 2.5 },
                        borderRadius: 3,
                        border: '1px solid #eee9f5',
                        bgcolor: '#ffffff',
                        transition: '0.2s',
                        '&:hover': {
                          borderColor: '#d8c5fa',
                          boxShadow: '0 6px 20px rgba(45, 25, 75, 0.05)',
                        },
                      }}
                    >
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1.5}
                      >
                        <Avatar
                          sx={{
                            width: 48,
                            height: 48,
                            bgcolor: '#eee5ff',
                            color: '#6d28d9',
                            fontWeight: 800,
                          }}
                        >
                          {customerName.charAt(0).toUpperCase()}
                        </Avatar>

                        <Box>
                          <Typography
                            sx={{
                              fontWeight: 800,
                              fontSize: 16,
                              color: '#282039',
                            }}
                          >
                            {customerName}
                          </Typography>

                          <Typography
                            sx={{
                              fontSize: 12,
                              color: '#898294',
                              mt: 0.3,
                            }}
                          >
                            Customer Booking
                          </Typography>
                        </Box>
                      </Stack>

                      <Divider sx={{ my: 2, borderColor: '#f0edf5' }} />

                      <Grid container spacing={2}>
                        {[
                          ['Email', trip.email || 'Not provided'],
                          ['Phone', trip.phone || 'Not provided'],
                          [
                            'Destination',
                            trip.destination ||
                              trip.title ||
                              trip.name ||
                              'Not specified',
                          ],
                          [
                            'Travelers',
                            trip.travelers || trip.numberOfTravelers || 1,
                          ],
                          ['Start Date', formatDate(trip.startDate)],
                          ['End Date', formatDate(trip.endDate)],
                          [
                            'Budget',
                            `₹${Number(trip.budget || 0).toLocaleString('en-IN')}`,
                          ],
                          [
                            'Travel Style',
                            trip.style || trip.category || 'Not specified',
                          ],
                        ].map(([label, value]) => (
                          <Grid item xs={12} sm={6} md={3} key={label}>
                            <Typography
                              sx={{
                                color: '#9992a6',
                                fontSize: 11,
                                fontWeight: 700,
                                mb: 0.6,
                                textTransform: 'uppercase',
                                letterSpacing: 0.5,
                              }}
                            >
                              {label}
                            </Typography>

                            <Typography
                              sx={{
                                color: '#393047',
                                fontSize: 13,
                                fontWeight: 600,
                                overflowWrap: 'anywhere',
                              }}
                            >
                              {value}
                            </Typography>
                          </Grid>
                        ))}
                      </Grid>

                      {trip.notes && (
                        <Box
                          sx={{
                            mt: 2,
                            p: 1.5,
                            borderRadius: 2,
                            bgcolor: '#faf8ff',
                          }}
                        >
                          <Typography
                            sx={{
                              color: '#898294',
                              fontSize: 11,
                              fontWeight: 700,
                              mb: 0.5,
                            }}
                          >
                            NOTES
                          </Typography>

                          <Typography sx={{ color: '#514760', fontSize: 13 }}>
                            {trip.notes}
                          </Typography>
                        </Box>
                      )}

                      <Divider sx={{ my: 2, borderColor: '#f0edf5' }} />

                      <Stack
                        direction={{ xs: 'column', sm: 'row' }}
                        justifyContent="space-between"
                        alignItems={{ xs: 'stretch', sm: 'center' }}
                        spacing={1.5}
                      >
                        <Typography sx={{ fontSize: 12, color: '#9992a6' }}>
                          Submitted: {formatDate(trip.createdAt)}
                        </Typography>

                        <Button
                          variant="contained"
                          disabled={isAccepted}
                          onClick={() => handleAccept(trip)}
                          sx={{
                            textTransform: 'none',
                            fontWeight: 700,
                            borderRadius: 2.5,
                            px: 3,
                            py: 1,
                            boxShadow: 'none',
                            bgcolor: '#7c3aed',
                            '&:hover': {
                              bgcolor: '#6d28d9',
                              boxShadow: 'none',
                            },
                            '&.Mui-disabled': {
                              bgcolor: '#dcfce7',
                              color: '#15803d',
                            },
                          }}
                        >
                          {isAccepted ? 'Accepted' : 'Pending'}
                        </Button>
                      </Stack>
                    </Paper>
                  );
                })}
              </Stack>
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default AdminDashboard;
