import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Box, Typography, Breadcrumbs, Link as MuiLink } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';

import { useTrips } from '../context/TripContext';
import TripForm from '../Components/TripForm';

const CreateTrip = () => {
  const navigate = useNavigate();
  const { addTrip } = useTrips();


  const handleCreateSubmit = async (newTripData) => {
  try {
    const created = await addTrip(newTripData);
    navigate(`/trip-details/${created.id}`);
  } catch (error) {
    console.error('Create trip error:', error);
    window.alert(
      'Failed to create trip. Make sure JSON Server is running on port 5000.'
    );
  }
};

  return (
    <Box sx={{ py: { xs: 3, md: 5 }, minHeight: 'calc(100vh - 160px)' }}>
      <Container maxWidth="lg">
        {/* Breadcrumbs */}
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          aria-label="breadcrumb"
          sx={{ mb: 2 }}
        >
          <MuiLink
            underline="hover"
            color="inherit"
            onClick={() => navigate('/home')}
            sx={{ cursor: 'pointer', fontSize: '0.88rem' }}
          >
            Dashboard
          </MuiLink>
          <MuiLink
            underline="hover"
            color="inherit"
            onClick={() => navigate('/my-trip')}
            sx={{ cursor: 'pointer', fontSize: '0.88rem' }}
          >
            Trips
          </MuiLink>
          <Typography color="text.primary" sx={{ fontSize: '0.88rem', fontWeight: 600 }}>
            Create Trip
          </Typography>
        </Breadcrumbs>

        {/* Page Title */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              <FlightTakeoffIcon fontSize="small" />
            </Box>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                color: '#1E293B',
                fontSize: { xs: '1.8rem', sm: '2.3rem' },
                letterSpacing: '-0.02em',
              }}
            >
              Plan a New Adventure
            </Typography>
          </Box>
          <Typography variant="body1" sx={{ color: '#64748B', maxWidth: 650 }}>
            Select a destination preset or enter custom travel details. Our live preview lets you see how your trip card will look instantly.
          </Typography>
        </Box>

        {/* Form Component */}
        <TripForm onSubmit={handleCreateSubmit} isEdit={false} />
      </Container>
    </Box>
  );
};

export default CreateTrip;
