
import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { useTrips } from '../context/TripContext';

const packages = [
  {
    id: 'munnar',
    title: 'Munnar Getaway',
    destination: 'Munnar, Kerala',
    category: 'Nature',
    days: 3,
    price: 4999,
    image:
      'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1000&q=80',
    description: 'Tea gardens, waterfalls and beautiful mountain views.',
  },
  {
    id: 'goa',
    title: 'Goa Beach Holiday',
    destination: 'Goa, India',
    category: 'Beach',
    days: 4,
    price: 7999,
    image:
      'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
    description: 'Explore beaches, sunset spots and local attractions.',
  },
  {
    id: 'manali',
    title: 'Manali Adventure',
    destination: 'Manali, India',
    category: 'Adventure',
    days: 5,
    price: 12999,
    image:
      'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
    description: 'Enjoy mountain scenery and a refreshing hill getaway.',
  },
  {
    id: 'bali',
    title: 'Bali Escape',
    destination: 'Bali, Indonesia',
    category: 'Cultural',
    days: 5,
    price: 24999,
    image:
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
    description: 'Discover tropical landscapes, temples and beaches.',
  },
  {
    id: 'wayanad',
    title: 'Wayanad Retreat',
    destination: 'Wayanad, Kerala',
    category: 'Nature',
    days: 2,
    price: 3499,
    image:
      'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=80',
    description: 'Enjoy greenery, forest views and peaceful surroundings.',
  },
  {
    id: 'jaipur',
    title: 'Jaipur Heritage Tour',
    destination: 'Jaipur, India',
    category: 'Cultural',
    days: 3,
    price: 6499,
    image:
      'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=80',
    description: 'Explore historic architecture, forts and local culture.',
  },
];

const ExplorePackages = () => {
  const navigate = useNavigate();
  const { addTrip } = useTrips();

  const [selectedPackage, setSelectedPackage] = useState(null);
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  const today = new Date().toLocaleDateString('en-CA');

  const closeBooking = () => {
    if (saving) return;

    setSelectedPackage(null);
    setTravelDate('');
    setTravelers(1);
    setCustomerName('');
    setEmail('');
    setPhone('');
    setError('');
    setSuccess(false);
  };

  const handleBooking = async (event) => {
    event.preventDefault();

    if (!selectedPackage || !travelDate || !customerName.trim() ||
        !email.trim() || !phone.trim()) {
      setError('Please complete all required fields.');
      return;
    }

    if (travelDate < today) {
      setError('Please select today or a future travel date.');
      return;
    }

    if (!Number.isInteger(Number(travelers)) || Number(travelers) < 1) {
      setError('Please enter at least one traveler.');
      return;
    }

    const start = new Date(`${travelDate}T12:00:00`);
    const end = new Date(start);
    end.setDate(end.getDate() + selectedPackage.days - 1);

    const endDate = [
      end.getFullYear(),
      String(end.getMonth() + 1).padStart(2, '0'),
      String(end.getDate()).padStart(2, '0'),
    ].join('-');

    const booking = {
      title: selectedPackage.title,
      name: selectedPackage.title,
      destination: selectedPackage.destination,
      category: selectedPackage.category,
      image: selectedPackage.image,
      startDate: travelDate,
      endDate,
      travelers: Number(travelers),
      budget: selectedPackage.price * Number(travelers),
      status: 'Upcoming',
      packageId: selectedPackage.id,
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      setSaving(true);
      setError('');

      await addTrip(booking);
      setSuccess(true);
    } catch (err) {
      console.error('Booking failed:', err);
      setError('Booking failed. Check that JSON Server is running on port 5000.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box sx={{ minHeight: '80vh', py: { xs: 4, md: 6 }, background: '#F8F7FC' }}>
      <Container maxWidth="lg">
        <Box sx={{ mb: 5 }}>
          <Typography
            variant="overline"
            sx={{ color: '#8B5CF6', fontWeight: 800, letterSpacing: 2 }}
          >
            FIND YOUR NEXT ADVENTURE
          </Typography>

          <Typography
            variant="h3"
            sx={{
              mt: 1,
              mb: 1.5,
              fontWeight: 800,
              color: '#21183D',
              fontSize: { xs: '2rem', md: '2.8rem' },
            }}
          >
            Explore Travel Packages
          </Typography>

          <Typography sx={{ color: '#777187', maxWidth: 650 }}>
            Choose a destination, select your travel date and book your next
            adventure in a few simple steps.
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(3, minmax(0, 1fr))',
            },
            gap: 3,
          }}
        >
          {packages.map((item) => (
            <Card
              key={item.id}
              sx={{
                borderRadius: 4,
                overflow: 'hidden',
                border: '1px solid #ECE7F5',
                boxShadow: '0 8px 24px rgba(139,92,246,0.07)',
                display: 'flex',
                flexDirection: 'column',
                transition: '0.25s',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: '0 16px 32px rgba(139,92,246,0.15)',
                },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={item.image}
                alt={item.destination}
                sx={{ objectFit: 'cover' }}
              />

              <CardContent
                sx={{ p: 2.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}
              >
                <Chip
                  label={item.category}
                  size="small"
                  sx={{
                    alignSelf: 'flex-start',
                    mb: 1.5,
                    bgcolor: '#F5F3FF',
                    color: '#7C3AED',
                    fontWeight: 700,
                  }}
                />

                <Typography variant="h6" sx={{ fontWeight: 800, color: '#21183D' }}>
                  {item.title}
                </Typography>

                <Typography sx={{ color: '#777187', fontSize: 14, mt: 0.5 }}>
                  {item.destination}
                </Typography>

                <Typography
                  sx={{ color: '#777187', fontSize: 14, mt: 1.5, flexGrow: 1 }}
                >
                  {item.description}
                </Typography>

                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mt: 2.5, mb: 2 }}
                >
                  <Box>
                    <Typography sx={{ color: '#8B5CF6', fontWeight: 800, fontSize: 21 }}>
                      ₹{item.price.toLocaleString('en-IN')}
                    </Typography>
                    <Typography sx={{ color: '#777187', fontSize: 12 }}>
                      per person
                    </Typography>
                  </Box>

                  <Chip label={`${item.days} days`} variant="outlined" />
                </Stack>

                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<FlightTakeoffIcon />}
                  onClick={() => {
                    setSelectedPackage(item);
                    setError('');
                    setSuccess(false);
                  }}
                  sx={{
                    py: 1.2,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                    '&:hover': { opacity: 0.9 },
                  }}
                >
                  Book This Trip
                </Button>
              </CardContent>
            </Card>
          ))}
        </Box>

        <Dialog
          open={Boolean(selectedPackage)}
          onClose={closeBooking}
          fullWidth
          maxWidth="sm"
          PaperProps={{ sx: { borderRadius: 4, p: { xs: 1, sm: 2 } } }}
        >
          {success ? (
            <>
              <DialogTitle sx={{ fontWeight: 800, color: '#166534' }}>
                Booking Confirmed!
              </DialogTitle>

              <DialogContent>
                <Alert severity="success" sx={{ mb: 2 }}>
                  Your booking has been saved successfully.
                </Alert>

                <Typography sx={{ mb: 1 }}>
                  <strong>{selectedPackage?.title}</strong>
                </Typography>

                <Typography sx={{ color: '#64748B', mb: 1 }}>
                  {selectedPackage?.destination}
                </Typography>

                <Typography>
                  Total: ₹{(selectedPackage.price * Number(travelers)).toLocaleString('en-IN')}
                </Typography>

                <Typography sx={{ color: '#64748B', mt: 1, fontSize: 14 }}>
                  This is a demo booking. No payment has been collected.
                </Typography>
              </DialogContent>

              <DialogActions sx={{ px: 3, pb: 2, gap: 1, flexWrap: 'wrap' }}>
                <Button onClick={closeBooking} sx={{ textTransform: 'none' }}>
                  Explore More
                </Button>
                <Button
                  variant="contained"
                  onClick={() => navigate('/my-trip')}
                  sx={{
                    borderRadius: 2,
                    textTransform: 'none',
                    background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                  }}
                >
                  View My Trips
                </Button>
              </DialogActions>
            </>
          ) : (
            <>
              <DialogTitle sx={{ fontWeight: 800, color: '#21183D' }}>
                Book {selectedPackage?.title}
              </DialogTitle>

              <Box component="form" onSubmit={handleBooking}>
                <DialogContent>
                  {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

                  <Typography sx={{ color: '#777187', mb: 2 }}>
                    {selectedPackage?.days} days · ₹
                    {selectedPackage?.price.toLocaleString('en-IN')} per person
                  </Typography>

                  <Stack spacing={2}>
                    <TextField
                      label="Full Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                      fullWidth
                    />

                    <TextField
                      label="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      fullWidth
                    />

                    <TextField
                      label="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      inputProps={{ inputMode: 'tel', maxLength: 15 }}
                      required
                      fullWidth
                    />

                    <TextField
                      label="Travel Date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      inputProps={{ min: today }}
                      InputLabelProps={{ shrink: true }}
                      required
                      fullWidth
                    />

                    <TextField
                      label="Number of Travelers"
                      type="number"
                      value={travelers}
                      onChange={(e) => setTravelers(e.target.value)}
                      inputProps={{ min: 1, max: 50, step: 1 }}
                      required
                      fullWidth
                    />

                    <Box sx={{ bgcolor: '#F5F3FF', borderRadius: 2, p: 2 }}>
                      <Typography sx={{ color: '#64748B', fontSize: 14 }}>
                        Estimated total package cost
                      </Typography>
                      <Typography sx={{ color: '#7C3AED', fontWeight: 800, fontSize: 24 }}>
                        ₹{selectedPackage
                          ? (selectedPackage.price * Math.max(0, Number(travelers) || 0)).toLocaleString('en-IN')
                          : '0'}
                      </Typography>
                    </Box>
                  </Stack>
                </DialogContent>

                <DialogActions sx={{ px: 3, pb: 2 }}>
                  <Button
                    onClick={closeBooking}
                    disabled={saving}
                    sx={{ textTransform: 'none' }}
                  >
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    variant="contained"
                    disabled={saving}
                    startIcon={<CalendarMonthIcon />}
                    sx={{
                      borderRadius: 2,
                      textTransform: 'none',
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                    }}
                  >
                    {saving ? 'Booking...' : 'Confirm Booking'}
                  </Button>
                </DialogActions>
              </Box>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
};

export default ExplorePackages;
