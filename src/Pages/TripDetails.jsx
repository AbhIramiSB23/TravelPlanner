import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Divider,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import ChecklistIcon from '@mui/icons-material/Checklist';
import NotesIcon from '@mui/icons-material/Notes';

import { useTrips } from '../context/TripContext';
import TripCard from '../Components/TripCard';

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { trips, getTrip, deleteTrip } = useTrips();
  const [deleteOpen, setDeleteOpen] = useState(false);

  // If no param, fallback to first trip or null
  const trip = id ? getTrip(id) : (trips.length > 0 ? trips[0] : null);

  // Interactive checklist state
  const defaultHighlights = trip?.highlights || [
    "Sightseeing & historic landmarks",
    "Sample famous local delicacies",
    "Sunset viewpoint photography",
    "Pack essentials & travel documents"
  ];
  const [checkedItems, setCheckedItems] = useState({});

  const handleToggleCheck = (index) => {
    setCheckedItems(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const handleDeleteConfirm = () => {
    if (trip) {
      deleteTrip(trip.id);
      navigate('/my-trip');
    }
  };

  if (!trip) {
    return (
      <Box sx={{ py: 8 }}>
        <Container maxWidth="sm">
          <Card sx={{ p: 5, textAlign: 'center', borderRadius: '24px' }}>
            <Typography variant="h5" sx={{ fontWeight: 800, mb: 2 }}>
              Trip Not Found
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748B', mb: 3 }}>
              The selected trip could not be found or has been removed.
            </Typography>
            <Button
              variant="contained"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate('/my-trip')}
              sx={{
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
              }}
            >
              Browse All Trips
            </Button>
          </Card>
        </Container>
      </Box>
    );
  }

  const otherTrips = trips.filter(t => t.id !== trip.id).slice(0, 3);

  const calculateDays = (start, end) => {
    if (!start || !end) return 1;
    const diffTime = Math.abs(new Date(end) - new Date(start));
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  };

  const daysCount = calculateDays(trip.startDate, trip.endDate);

  return (
    <Box sx={{ py: { xs: 3, md: 5 }, minHeight: 'calc(100vh - 160px)' }}>
      <Container maxWidth="lg">
        {/* Back and Action Navigation */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/my-trip')}
            sx={{
              color: '#64748B',
              fontWeight: 600,
              borderRadius: '10px',
              '&:hover': { backgroundColor: '#F1F5F9', color: '#1E293B' },
            }}
          >
            Back to Trips
          </Button>

          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button
              variant="outlined"
              startIcon={<EditOutlinedIcon />}
              onClick={() => navigate(`/edit-trip/${trip.id}`)}
              sx={{
                borderRadius: '12px',
                borderColor: '#DDD6FE',
                color: '#7C3AED',
                fontWeight: 700,
                '&:hover': { borderColor: '#8B5CF6', backgroundColor: '#F5F3FF' },
              }}
            >
              Edit Trip
            </Button>

            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteOutlineOutlinedIcon />}
              onClick={() => setDeleteOpen(true)}
              sx={{
                borderRadius: '12px',
                fontWeight: 700,
              }}
            >
              Delete
            </Button>
          </Box>
        </Box>

        {/* Hero Destination Banner */}
        <Box
          sx={{
            position: 'relative',
            borderRadius: { xs: '20px', md: '28px' },
            overflow: 'hidden',
            height: { xs: 300, sm: 400, md: 460 },
            mb: 4,
            boxShadow: '0 20px 45px -10px rgba(139, 92, 246, 0.25)',
          }}
        >
          <Box
            component="img"
            src={trip.image}
            alt={trip.title}
            sx={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(15, 23, 42, 0.75) 100%)',
            }}
          />

          {/* Floating Badges */}
          <Box sx={{ position: 'absolute', top: 24, left: 24, display: 'flex', gap: 1 }}>
            <Chip
              label={trip.category}
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                color: '#8B5CF6',
                fontWeight: 800,
                backdropFilter: 'blur(8px)',
              }}
            />
            <Chip
              label={trip.status}
              sx={{
                backgroundColor: trip.status === 'Upcoming' ? '#8B5CF6' : trip.status === 'Completed' ? '#10B981' : '#FB923C',
                color: '#FFFFFF',
                fontWeight: 800,
              }}
            />
          </Box>

          {/* Banner Title & Location */}
          <Box sx={{ position: 'absolute', bottom: 30, left: 30, right: 30, color: 'white' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#FBCFE8', mb: 1 }}>
              <LocationOnOutlinedIcon />
              <Typography variant="subtitle1" sx={{ fontWeight: 700, letterSpacing: '0.02em' }}>
                {trip.destination}
              </Typography>
            </Box>
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: { xs: '1.8rem', sm: '2.5rem', md: '3rem' },
                lineHeight: 1.2,
                textShadow: '0 2px 10px rgba(0,0,0,0.3)',
              }}
            >
              {trip.title}
            </Typography>
          </Box>
        </Box>

        {/* Quick Information Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* Dates & Duration */}
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: '20px', backgroundColor: '#FAF5FF', border: '1px solid #DDD6FE' }}>
              <CardContent sx={{ p: 2.8 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                  <CalendarMonthOutlinedIcon sx={{ color: '#8B5CF6' }} />
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                    DATES & DURATION
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1E293B', fontSize: '1.05rem' }}>
                  {trip.startDate}
                </Typography>
                <Typography variant="body2" sx={{ color: '#8B5CF6', fontWeight: 700 }}>
                  {daysCount} Days Total
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Estimated Budget */}
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: '20px', backgroundColor: '#ECFDF5', border: '1px solid #A7F3D0' }}>
              <CardContent sx={{ p: 2.8 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                  <AttachMoneyIcon sx={{ color: '#10B981' }} />
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                    TOTAL BUDGET
                  </Typography>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#047857' }}>
                  ${Number(trip.budget).toLocaleString()}
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748B' }}>
                  ${Math.round(Number(trip.budget) / (daysCount || 1))} / day
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Companions */}
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: '20px', backgroundColor: '#EFF6FF', border: '1px solid #BFDBFE' }}>
              <CardContent sx={{ p: 2.8 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                  <GroupOutlinedIcon sx={{ color: '#3B82F6' }} />
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                    TRAVEL PARTY
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1E293B' }}>
                  {trip.travelers} {Number(trip.travelers) === 1 ? 'Traveler' : 'Travelers'}
                </Typography>
                <Typography variant="body2" sx={{ color: '#3B82F6', fontWeight: 600 }}>
                  Ready to explore
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Category */}
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: '20px', backgroundColor: '#FFF7ED', border: '1px solid #FED7AA' }}>
              <CardContent sx={{ p: 2.8 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                  <LocationOnOutlinedIcon sx={{ color: '#FB923C' }} />
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                    TRIP CATEGORY
                  </Typography>
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#C2410C' }}>
                  {trip.category}
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748B' }}>
                  Curated theme
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Notes & Packing Checklist */}
        <Grid container spacing={4} sx={{ mb: 6 }}>
          {/* Notes Card */}
          <Grid item xs={12} md={7}>
            <Card sx={{ borderRadius: '24px', p: 3.5, height: '100%' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <NotesIcon sx={{ color: '#8B5CF6' }} />
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1E293B' }}>
                  Trip Notes & Highlights
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: '#475569', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
                {trip.notes || 'No notes added for this trip yet. Click "Edit Trip" to add reminders, flight numbers, or must-try restaurants.'}
              </Typography>
            </Card>
          </Grid>

          {/* Checklist Card */}
          <Grid item xs={12} md={5}>
            <Card sx={{ borderRadius: '24px', p: 3.5, height: '100%', backgroundColor: '#FFFFFF' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <ChecklistIcon sx={{ color: '#EC4899' }} />
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1E293B' }}>
                  Itinerary Checklist
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#64748B', mb: 2 }}>
                Check off activities as you plan or complete them:
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {defaultHighlights.map((item, idx) => (
                  <FormControlLabel
                    key={idx}
                    control={
                      <Checkbox
                        checked={Boolean(checkedItems[idx])}
                        onChange={() => handleToggleCheck(idx)}
                        sx={{
                          color: '#A78BFA',
                          '&.Mui-checked': { color: '#8B5CF6' },
                        }}
                      />
                    }
                    label={
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 500,
                          color: checkedItems[idx] ? '#94A3B8' : '#334155',
                          textDecoration: checkedItems[idx] ? 'line-through' : 'none',
                        }}
                      >
                        {item}
                      </Typography>
                    }
                  />
                ))}
              </Box>
            </Card>
          </Grid>
        </Grid>

        {/* Other Recommended Trips */}
        {otherTrips.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#1E293B', mb: 3 }}>
              Explore Other Journeys
            </Typography>
            <Grid container spacing={3.5}>
              {otherTrips.map(otherTrip => (
                <Grid item xs={12} sm={6} md={4} key={otherTrip.id}>
                  <TripCard trip={otherTrip} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Delete Modal */}
        <Dialog
          open={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          PaperProps={{ sx: { borderRadius: '20px', p: 1.5 } }}
        >
          <DialogTitle sx={{ fontWeight: 800, color: '#1E293B', pb: 1 }}>
            Delete Journey?
          </DialogTitle>
          <DialogContent>
            <DialogContentText sx={{ color: '#64748B' }}>
              Are you sure you want to permanently delete <strong>"{trip.title}"</strong>?
            </DialogContentText>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setDeleteOpen(false)} sx={{ color: '#64748B', fontWeight: 600 }}>
              Cancel
            </Button>
            <Button
              onClick={handleDeleteConfirm}
              variant="contained"
              color="error"
              sx={{ borderRadius: '10px', fontWeight: 700 }}
            >
              Confirm Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default TripDetails;