
import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  Stack,
  Alert,
  Divider,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useTrips } from '../context/TripContext';

const packages = [
  {
    id: 'munnar',
    title: 'Munnar Getaway',
    destination: 'Munnar, Kerala',
    category: 'Nature',
    days: 3,
    price: 4999,
    image: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'goa',
    title: 'Goa Beach Holiday',
    destination: 'Goa, India',
    category: 'Beach',
    days: 4,
    price: 7999,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'manali',
    title: 'Manali Adventure',
    destination: 'Manali, India',
    category: 'Adventure',
    days: 5,
    price: 12999,
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'bali',
    title: 'Bali Escape',
    destination: 'Bali, Indonesia',
    category: 'Cultural',
    days: 5,
    price: 24999,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'wayanad',
    title: 'Wayanad Retreat',
    destination: 'Wayanad, Kerala',
    category: 'Nature',
    days: 2,
    price: 3499,
    image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 'jaipur',
    title: 'Jaipur Heritage Tour',
    destination: 'Jaipur, India',
    category: 'Cultural',
    days: 3,
    price: 6499,
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1000&q=80',
  },
];

const NewTrip = () => {
  const navigate = useNavigate();
  const { addTrip } = useTrips();

  const [form, setForm] = useState({
    packageId: '',
    customerName: '',
    email: '',
    phone: '',
    startDate: '',
    travelers: 1,
  });

  const [error, setError] = useState('');
  const [emailMessage, setEmailMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const [saving, setSaving] = useState(false);

  const selectedPackage = packages.find(
    (item) => item.id === form.packageId
  );

  const today = new Date().toLocaleDateString('en-CA');

  const endDate = (() => {
    if (!form.startDate || !selectedPackage) return '';

    const date = new Date(`${form.startDate}T12:00:00`);
    date.setDate(date.getDate() + selectedPackage.days - 1);

    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
      String(date.getDate()).padStart(2, '0'),
    ].join('-');
  })();

  const totalPrice = selectedPackage
    ? selectedPackage.price * Number(form.travelers || 0)
    : 0;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');
    setEmailMessage('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setEmailMessage('');

    if (!selectedPackage) {
      setError('Please select a travel package.');
      return;
    }

    if (
      !form.customerName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.startDate
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    if (form.startDate < today) {
      setError('Please select today or a future travel date.');
      return;
    }

    if (
      !Number.isInteger(Number(form.travelers)) ||
      Number(form.travelers) < 1 ||
      Number(form.travelers) > 50
    ) {
      setError('Enter between 1 and 50 travelers.');
      return;
    }

    const booking = {
      name: selectedPackage.title,
      title: selectedPackage.title,
      destination: selectedPackage.destination,
      category: selectedPackage.category,
      image: selectedPackage.image,
      packageId: selectedPackage.id,
      startDate: form.startDate,
      endDate,
      travelers: Number(form.travelers),
      budget: totalPrice,
      customerName: form.customerName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      status: 'Upcoming',
      createdAt: new Date().toISOString(),
    };

    try {
      setSaving(true);

     
      await addTrip(booking);

     
      try {
        const response = await fetch(
          'http://localhost:5001/send-booking-email',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(booking),
          }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || 'Email could not be sent.');
        }

        setEmailMessage(
          'Booking saved successfully. Confirmation email sent to ' +
            form.email.trim()
        );
      } catch (emailError) {
        console.error('Email error:', emailError);

        setEmailMessage(
          'Booking saved successfully, but the confirmation email could not be sent. Please check the email server.'
        );
      }

      setSuccess(true);
    } catch (err) {
      console.error('Booking error:', err);

      setError(
        'Booking could not be saved. Check that JSON Server is running on port 5000.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '85vh',
        py: { xs: 3, md: 6 },
        background: '#F8F7FC',
      }}
    >
      <Container maxWidth="md">
        <Box sx={{ mb: 4 }}>
          <Typography
            sx={{
              color: '#8B5CF6',
              fontWeight: 800,
              letterSpacing: 2,
              fontSize: 13,
            }}
          >
            YOUR NEXT ADVENTURE STARTS HERE
          </Typography>

          <Typography
            variant="h3"
            sx={{
              mt: 1,
              mb: 1,
              fontWeight: 800,
              color: '#21183D',
              fontSize: { xs: 30, md: 40 },
            }}
          >
            Book Your Trip
          </Typography>

          <Typography sx={{ color: '#777187' }}>
            Choose a destination and confirm your travel details.
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 4 },
            borderRadius: 4,
            border: '1px solid #ECE7F5',
            background: '#FFFFFF',
          }}
        >
          {success ? (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography sx={{ fontSize: 55, mb: 2, color: '#16A34A' }}>
                ✓
              </Typography>

              <Typography
                variant="h4"
                sx={{ fontWeight: 800, color: '#166534', mb: 2 }}
              >
                Booking Confirmed!
              </Typography>

              <Alert severity="success" sx={{ mb: 3, textAlign: 'left' }}>
                Your booking has been saved successfully.
              </Alert>

              {emailMessage && (
                <Alert
                  severity={
                    emailMessage.includes('could not be sent')
                      ? 'warning'
                      : 'success'
                  }
                  sx={{ mb: 3, textAlign: 'left' }}
                >
                  {emailMessage}
                </Alert>
              )}

              <Typography sx={{ fontWeight: 700, mb: 1 }}>
                {selectedPackage?.title}
              </Typography>

              <Typography sx={{ color: '#777187', mb: 1 }}>
                {selectedPackage?.destination}
              </Typography>

              <Typography sx={{ color: '#777187', mb: 1 }}>
                {form.startDate} to {endDate}
              </Typography>

              <Typography sx={{ color: '#777187', mb: 1 }}>
                {form.travelers} traveler(s)
              </Typography>

              <Typography
                sx={{ color: '#7C3AED', fontWeight: 800, fontSize: 23, mb: 3 }}
              >
                Total: ₹{totalPrice.toLocaleString('en-IN')}
              </Typography>

              <Button
                variant="contained"
                onClick={() => navigate('/MyTrips')}
                sx={{
                  mr: 1,
                  mb: 1,
                  borderRadius: 2,
                  textTransform: 'none',
                  background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                }}
              >
                View My Trips
              </Button>

              <Button
                variant="outlined"
                onClick={() => navigate('/packages')}
                sx={{
                  mb: 1,
                  borderRadius: 2,
                  textTransform: 'none',
                  color: '#7C3AED',
                }}
              >
                Explore Packages
              </Button>
            </Box>
          ) : (
            <Box component="form" onSubmit={handleSubmit}>
              {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                  {error}
                </Alert>
              )}

              <Typography
                variant="h6"
                sx={{ fontWeight: 800, color: '#30264B', mb: 2 }}
              >
                1. Choose Your Package
              </Typography>

              <Stack spacing={2.5}>
                <TextField
                  select
                  label="Select Travel Package"
                  name="packageId"
                  value={form.packageId}
                  onChange={handleChange}
                  required
                  fullWidth
                >
                  {packages.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.title} — ₹
                      {item.price.toLocaleString('en-IN')} per person
                    </MenuItem>
                  ))}
                </TextField>

                {selectedPackage && (
                  <Box
                    sx={{
                      p: 2.5,
                      borderRadius: 3,
                      background: '#F5F3FF',
                      border: '1px solid #E9D5FF',
                    }}
                  >
                    <Typography
                      variant="h6"
                      sx={{ fontWeight: 800, color: '#30264B' }}
                    >
                      {selectedPackage.title}
                    </Typography>

                    <Typography sx={{ color: '#777187', mt: 0.5 }}>
                      {selectedPackage.destination}
                    </Typography>

                    <Typography sx={{ color: '#777187', mt: 0.5 }}>
                      {selectedPackage.days} days · {selectedPackage.category}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 1,
                        color: '#7C3AED',
                        fontSize: 22,
                        fontWeight: 800,
                      }}
                    >
                      ₹{selectedPackage.price.toLocaleString('en-IN')}
                      <Typography
                        component="span"
                        sx={{ color: '#777187', fontSize: 13, ml: 1 }}
                      >
                        per person
                      </Typography>
                    </Typography>
                  </Box>
                )}

                <Divider />

                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: '#30264B' }}
                >
                  2. Your Details
                </Typography>

                <TextField
                  label="Full Name"
                  name="customerName"
                  value={form.customerName}
                  onChange={handleChange}
                  required
                  fullWidth
                />

                <TextField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  fullWidth
                />

                <TextField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  inputProps={{ maxLength: 15 }}
                  required
                  fullWidth
                />

                <Divider />

                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: '#30264B' }}
                >
                  3. Travel Dates
                </Typography>

                <TextField
                  label="Start Date"
                  name="startDate"
                  type="date"
                  value={form.startDate}
                  onChange={handleChange}
                  slotProps={{
                    inputLabel: { shrink: true },
                    htmlInput: { min: today },
                  }}
                  required
                  fullWidth
                />

                <TextField
                  label="End Date"
                  type="date"
                  value={endDate}
                  slotProps={{
                    inputLabel: { shrink: true },
                    htmlInput: { readOnly: true },
                  }}
                  helperText={
                    selectedPackage && form.startDate
                      ? `Automatically calculated for ${selectedPackage.days} days`
                      : 'Select a package and start date first'
                  }
                  fullWidth
                />

                <TextField
                  label="Number of Travelers"
                  name="travelers"
                  type="number"
                  value={form.travelers}
                  onChange={handleChange}
                  slotProps={{
                    htmlInput: { min: 1, max: 50, step: 1 },
                  }}
                  required
                  fullWidth
                />

                <Box
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    background: '#F5F3FF',
                    border: '1px solid #E9D5FF',
                  }}
                >
                  <Typography sx={{ color: '#777187', fontSize: 14 }}>
                    Estimated Total Price
                  </Typography>

                  <Typography
                    variant="h4"
                    sx={{ color: '#7C3AED', fontWeight: 800, mt: 0.5 }}
                  >
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </Typography>

                  <Typography sx={{ color: '#777187', fontSize: 13, mt: 1 }}>
                    Package price × number of travelers
                  </Typography>
                </Box>

                <Button
                  type="submit"
                  variant="contained"
                  disabled={saving}
                  fullWidth
                  sx={{
                    py: 1.6,
                    borderRadius: 2,
                    textTransform: 'none',
                    fontSize: 16,
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #8B5CF6, #EC4899)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #7C3AED, #DB2777)',
                    },
                  }}
                >
                  {saving ? 'Booking...' : 'Confirm Booking'}
                </Button>

                <Typography
                  sx={{ color: '#777187', fontSize: 13, textAlign: 'center' }}
                >
                  Demo booking only. No online payment is collected.
                </Typography>
              </Stack>
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default NewTrip;
