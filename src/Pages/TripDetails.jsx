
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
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

const DEFAULT_HIGHLIGHTS = [
  'Sightseeing & historic landmarks',
  'Sample famous local delicacies',
  'Sunset viewpoint photography',
  'Pack essentials & travel documents',
];

const TripDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const tripContext = useTrips() || {};
  const trips = Array.isArray(tripContext.trips)
    ? tripContext.trips
    : [];
  const deleteTrip = tripContext.deleteTrip;

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [checkedItems, setCheckedItems] = useState({});

  // Find trip safely, supporting both string and numeric IDs.
  const trip = id
    ? trips.find((item) => String(item.id) === String(id)) || null
    : trips[0] || null;

  const otherTrips = trip
    ? trips
        .filter((item) => String(item.id) !== String(trip.id))
        .slice(0, 3)
    : [];

  const highlights = Array.isArray(trip?.highlights)
    ? trip.highlights
    : DEFAULT_HIGHLIGHTS;

  const handleToggleCheck = (index) => {
    setCheckedItems((previous) => ({
      ...previous,
      [index]: !previous[index],
    }));
  };

  const calculateDays = (start, end) => {
    if (!start || !end) return 1;

    const startDate = new Date(start);
    const endDate = new Date(end);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime())
    ) {
      return 1;
    }

    const difference = Math.round(
      (Date.UTC(
        endDate.getFullYear(),
        endDate.getMonth(),
        endDate.getDate()
      ) -
        Date.UTC(
          startDate.getFullYear(),
          startDate.getMonth(),
          startDate.getDate()
        )) /
        (1000 * 60 * 60 * 24)
    );

    return Math.max(1, difference + 1);
  };

  const formatDate = (date) => {
    if (!date) return 'Not specified';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return String(date);
    }

    return parsedDate.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const budget = Number(trip?.budget) || 0;
  const travelers = Number(trip?.travelers) || 1;
  const daysCount = trip
    ? calculateDays(trip.startDate, trip.endDate)
    : 1;

  const handleDeleteConfirm = async () => {
    if (!trip) return;

    if (typeof deleteTrip !== 'function') {
      console.error(
        'deleteTrip is not available in TripContext.'
      );
      return;
    }

    try {
      await deleteTrip(trip.id);
      setDeleteOpen(false);
      navigate('/my-trip');
    } catch (error) {
      console.error('Unable to delete trip:', error);
    }
  };

  if (!trip) {
    return (
      <Box sx={{ py: 8, minHeight: '60vh' }}>
        <Container maxWidth="sm">
          <Card
            sx={{
              p: 5,
              textAlign: 'center',
              borderRadius: '24px',
            }}
          >
            <Typography
              variant="h5"
              sx={{ fontWeight: 800, mb: 2 }}
            >
              Trip Not Found
            </Typography>

            <Typography
              variant="body2"
              sx={{ color: '#64748B', mb: 3 }}
            >
              The selected trip could not be found or has been
              removed. Please check your trips.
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
              Browse All Trips
            </Button>
          </Card>
        </Container>
      </Box>
    );
  }

  const status = trip.status || 'Upcoming';
  const category = trip.category || trip.style || 'General';
  const title = trip.title || trip.name || 'Untitled Trip';
  const destination = trip.destination || 'Destination not specified';
  const image = trip.image || '';

  return (
    <Box
      sx={{
        py: { xs: 3, md: 5 },
        minHeight: 'calc(100vh - 160px)',
        backgroundColor: '#FAFAFF',
      }}
    >
      <Container maxWidth="lg">
        {/* Back and action buttons */}
        <Box
          sx={{
            display: 'flex',
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 2,
            mb: 3,
          }}
        >
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/my-trip')}
            sx={{
              color: '#64748B',
              fontWeight: 600,
              borderRadius: '10px',
              '&:hover': {
                backgroundColor: '#F1F5F9',
                color: '#1E293B',
              },
            }}
          >
            Back to Trips
          </Button>

          <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              startIcon={<EditOutlinedIcon />}
              onClick={() => navigate(`/edit-trip/${trip.id}`)}
              sx={{
                borderRadius: '12px',
                borderColor: '#DDD6FE',
                color: '#7C3AED',
                fontWeight: 700,
                '&:hover': {
                  borderColor: '#8B5CF6',
                  backgroundColor: '#F5F3FF',
                },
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

        {/* Destination banner */}
        <Box
          sx={{
            position: 'relative',
            borderRadius: { xs: '20px', md: '28px' },
            overflow: 'hidden',
            height: { xs: 300, sm: 400, md: 460 },
            mb: 4,
            backgroundColor: '#EDE9FE',
            boxShadow: '0 20px 45px -10px rgba(139, 92, 246, 0.25)',
          }}
        >
          {image ? (
            <Box
              component="img"
              src={image}
              alt={title}
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
              sx={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          ) : null}

          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(15,23,42,0.82) 100%)',
            }}
          />

          <Box
            sx={{
              position: 'absolute',
              top: 24,
              left: 24,
              right: 24,
              display: 'flex',
              gap: 1,
              flexWrap: 'wrap',
            }}
          >
            <Chip
              label={category}
              sx={{
                backgroundColor: 'rgba(255,255,255,0.92)',
                color: '#8B5CF6',
                fontWeight: 800,
              }}
            />

            <Chip
              label={status}
              sx={{
                backgroundColor:
                  status === 'Upcoming'
                    ? '#8B5CF6'
                    : status === 'Completed'
                    ? '#10B981'
                    : '#FB923C',
                color: '#FFFFFF',
                fontWeight: 800,
              }}
            />
          </Box>

          <Box
            sx={{
              position: 'absolute',
              bottom: 30,
              left: { xs: 20, md: 30 },
              right: 20,
              color: 'white',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: '#FBCFE8',
                mb: 1,
              }}
            >
              <LocationOnOutlinedIcon />

              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 700 }}
              >
                {destination}
              </Typography>
            </Box>

            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                fontSize: {
                  xs: '1.8rem',
                  sm: '2.5rem',
                  md: '3rem',
                },
                lineHeight: 1.2,
                overflowWrap: 'anywhere',
                textShadow: '0 2px 10px rgba(0,0,0,0.3)',
              }}
            >
              {title}
            </Typography>
          </Box>
        </Box>

        {/* Trip information cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                height: '100%',
                borderRadius: '20px',
                backgroundColor: '#FAF5FF',
                border: '1px solid #DDD6FE',
              }}
            >
              <CardContent sx={{ p: 2.8 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    mb: 1,
                  }}
                >
                  <CalendarMonthOutlinedIcon sx={{ color: '#8B5CF6' }} />
                  <Typography
                    variant="caption"
                    sx={{
                      fontWeight: 700,
                      color: '#64748B',
                    }}
                  >
                    DATES & DURATION
                  </Typography>
                </Box>

                <Typography
                  variant="body1"
                  sx={{ fontWeight: 800, color: '#1E293B' }}
                >
                  {formatDate(trip.startDate)}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: '#64748B', mt: 0.5 }}
                >
                  To {formatDate(trip.endDate)}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: '#8B5CF6',
                    fontWeight: 700,
                    mt: 1,
                  }}
                >
                  {daysCount} {daysCount === 1 ? 'Day' : 'Days'} Total
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                height: '100%',
                borderRadius: '20px',
                backgroundColor: '#ECFDF5',
                border: '1px solid #A7F3D0',
              }}
            >
              <CardContent sx={{ p: 2.8 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    mb: 1,
                  }}
                >
                  <AttachMoneyIcon sx={{ color: '#10B981' }} />
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 700, color: '#64748B' }}
                  >
                    TOTAL BUDGET
                  </Typography>
                </Box>

                <Typography
                  variant="h5"
                  sx={{ fontWeight: 800, color: '#047857' }}
                >
                  ${budget.toLocaleString()}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: '#64748B' }}
                >
                  ${Math.round(budget / daysCount).toLocaleString()} / day
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                height: '100%',
                borderRadius: '20px',
                backgroundColor: '#EFF6FF',
                border: '1px solid #BFDBFE',
              }}
            >
              <CardContent sx={{ p: 2.8 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    mb: 1,
                  }}
                >
                  <GroupOutlinedIcon sx={{ color: '#3B82F6' }} />
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 700, color: '#64748B' }}
                  >
                    TRAVEL PARTY
                  </Typography>
                </Box>

                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: '#1E293B' }}
                >
                  {travelers} {travelers === 1 ? 'Traveler' : 'Travelers'}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: '#3B82F6', fontWeight: 600 }}
                >
                  Ready to explore
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card
              sx={{
                height: '100%',
                borderRadius: '20px',
                backgroundColor: '#FFF7ED',
                border: '1px solid #FED7AA',
              }}
            >
              <CardContent sx={{ p: 2.8 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    mb: 1,
                  }}
                >
                  <LocationOnOutlinedIcon sx={{ color: '#FB923C' }} />
                  <Typography
                    variant="caption"
                    sx={{ fontWeight: 700, color: '#64748B' }}
                  >
                    TRIP CATEGORY
                  </Typography>
                </Box>

                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: '#C2410C' }}
                >
                  {category}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{ color: '#64748B' }}
                >
                  Curated theme
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Notes and checklist */}
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} md={7}>
            <Card
              sx={{
                borderRadius: '24px',
                p: { xs: 2.5, md: 3.5 },
                height: '100%',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  mb: 2,
                }}
              >
                <NotesIcon sx={{ color: '#8B5CF6' }} />

                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: '#1E293B' }}
                >
                  Trip Notes & Highlights
                </Typography>
              </Box>

              <Typography
                variant="body1"
                sx={{
                  color: '#475569',
                  lineHeight: 1.8,
                  whiteSpace: 'pre-line',
                  overflowWrap: 'anywhere',
                }}
              >
                {trip.notes ||
                  'No notes added for this trip yet. Click "Edit Trip" to add reminders, flight numbers, or must-try restaurants.'}
              </Typography>
            </Card>
          </Grid>

          <Grid item xs={12} md={5}>
            <Card
              sx={{
                borderRadius: '24px',
                p: { xs: 2.5, md: 3.5 },
                height: '100%',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  mb: 2,
                }}
              >
                <ChecklistIcon sx={{ color: '#EC4899' }} />

                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: '#1E293B' }}
                >
                  Itinerary Checklist
                </Typography>
              </Box>

              <Typography
                variant="body2"
                sx={{ color: '#64748B', mb: 2 }}
              >
                Check off activities as you plan or complete them:
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                {highlights.map((item, index) => (
                  <FormControlLabel
                    key={`${index}-${item}`}
                    control={
                      <Checkbox
                        checked={Boolean(checkedItems[index])}
                        onChange={() => handleToggleCheck(index)}
                        sx={{
                          color: '#A78BFA',
                          '&.Mui-checked': {
                            color: '#8B5CF6',
                          },
                        }}
                      />
                    }
                    label={
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 500,
                          color: checkedItems[index]
                            ? '#94A3B8'
                            : '#334155',
                          textDecoration: checkedItems[index]
                            ? 'line-through'
                            : 'none',
                        }}
                      >
                        {String(item)}
                      </Typography>
                    }
                  />
                ))}
              </Box>
            </Card>
          </Grid>
        </Grid>

        {/* Other trips */}
        {otherTrips.length > 0 && (
          <Box sx={{ mt: 6 }}>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                color: '#1E293B',
                mb: 3,
              }}
            >
              Explore Other Journeys
            </Typography>

            <Grid container spacing={3}>
              {otherTrips.map((otherTrip) => (
                <Grid item xs={12} sm={6} md={4} key={otherTrip.id}>
                  <TripCard trip={otherTrip} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Delete confirmation dialog */}
        <Dialog
          open={deleteOpen}
          onClose={() => setDeleteOpen(false)}
          PaperProps={{
            sx: { borderRadius: '20px', p: 1.5 },
          }}
        >
          <DialogTitle
            sx={{
              fontWeight: 800,
              color: '#1E293B',
              pb: 1,
            }}
          >
            Delete Journey?
          </DialogTitle>

          <DialogContent>
            <DialogContentText sx={{ color: '#64748B' }}>
              Are you sure you want to permanently delete{' '}
              <strong>"{title}"</strong>?
            </DialogContentText>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button
              onClick={() => setDeleteOpen(false)}
              sx={{ color: '#64748B', fontWeight: 600 }}
            >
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
