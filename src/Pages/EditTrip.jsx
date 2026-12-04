
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import {
  Container,
  Box,
  Typography,
  Breadcrumbs,
  Link as MuiLink,
  Button,
  Paper,
} from '@mui/material';

import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

import { useTrips } from '../context/TripContext';
import { getTripById } from '../Services/allApi';
import TripForm from '../Components/TripForm';

const EditTrip = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { trips, editTrip } = useTrips();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const existingTrip = trips.find(
      (item) => String(item.id) === String(id)
    );

    if (existingTrip) {
      setTrip(existingTrip);
      setLoading(false);
      return;
    }

    const fetchTrip = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getTripById(id);
        setTrip(data);
      } catch (err) {
        console.error('Failed to load trip:', err);
        setError('Unable to load this trip. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchTrip();
  }, [id, trips]);

  const handleEditSubmit = async (updatedData) => {
    try {
      await editTrip(id, updatedData);
      navigate(`/trip-details/${id}`);
    } catch (err) {
      console.error('Failed to update trip:', err);
      alert('Failed to update trip. Please try again.');
    }
  };

  if (loading) {
    return (
      <Container sx={{ py: 8 }}>
        <Typography align="center">
          Loading trip details...
        </Typography>
      </Container>
    );
  }

  if (error || !trip) {
    return (
      <Box sx={{ py: 8 }}>
        <Container maxWidth="sm">
          <Paper
            sx={{
              p: 5,
              textAlign: 'center',
              borderRadius: '24px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
            }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: 800, color: '#1E293B', mb: 2 }}
            >
              Trip Not Found
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: '#64748B', mb: 3 }}
            >
              {error || 'The trip does not exist or may have been deleted.'}
            </Typography>

            <Button
              variant="contained"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate('/my-trip')}
              sx={{
                borderRadius: '12px',
                background:
                  'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
              }}
            >
              Return to Trips
            </Button>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        py: { xs: 3, md: 5 },
        minHeight: 'calc(100vh - 160px)',
      }}
    >
      <Container maxWidth="lg">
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

          <Typography
            color="text.primary"
            sx={{ fontSize: '0.88rem', fontWeight: 600 }}
          >
            Edit Trip
          </Typography>
        </Breadcrumbs>

        <Box sx={{ mb: 4 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              mb: 1,
            }}
          >
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: '12px',
                background:
                  'linear-gradient(135deg, #EC4899 0%, #FB923C 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
              }}
            >
              <EditOutlinedIcon fontSize="small" />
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
              Edit Trip Details
            </Typography>
          </Box>

          <Typography variant="body1" sx={{ color: '#64748B' }}>
            Modify your dates, travel companions, budget, or notes for{' '}
            {trip.destination}.
          </Typography>
        </Box>

        <TripForm
          initialData={trip}
          onSubmit={handleEditSubmit}
          isEdit={true}
        />
      </Container>
    </Box>
  );
};

export default EditTrip;
