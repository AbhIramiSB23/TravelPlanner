
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Box,
  Grid,
  TextField,
  MenuItem,
  Button,
  Typography,
  Card,
  CardContent,
  Avatar,
  Chip,
  Divider,
  InputAdornment,
} from '@mui/material';

import SaveIcon from '@mui/icons-material/Save';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const SAMPLE_DESTINATION_IMAGES = [
  {
    name: 'Kyoto, Japan',
    category: 'Cultural',
    url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Paris, France',
    category: 'Romantic',
    url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Bali, Indonesia',
    category: 'Beach',
    url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Tokyo, Japan',
    category: 'City Break',
    url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Swiss Alps, Switzerland',
    category: 'Nature',
    url: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Kerala, India',
    category: 'Adventure',
    url: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
  },
];

const CATEGORIES = [
  'Cultural',
  'Romantic',
  'Adventure',
  'Beach',
  'Nature',
  'City Break',
];

const STATUSES = ['Upcoming', 'Planning', 'Completed'];

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80';

const getDefaultFormData = () => ({
  title: '',
  destination: '',
  category: 'Cultural',
  startDate: '',
  endDate: '',
  budget: '',
  travelers: 1,
  status: 'Upcoming',
  image: '',
  notes: '',
});

const TripForm = ({
  initialData = null,
  onSubmit,
  isEdit = false,
}) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(getDefaultFormData);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || initialData.name || '',
        destination: initialData.destination || '',
        category: initialData.category || initialData.style || 'Cultural',
        startDate: initialData.startDate || '',
        endDate: initialData.endDate || '',
        budget: initialData.budget ?? '',
        travelers: initialData.travelers || 1,
        status: initialData.status || 'Upcoming',
        image: initialData.image || '',
        notes: initialData.notes || '',
      });
    } else {
      setFormData(getDefaultFormData());
    }

    setErrors({});
    setSubmitError('');
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: '',
    }));

    setSubmitError('');
  };

  const handleSelectPreset = (preset) => {
    setFormData((previous) => ({
      ...previous,
      destination: preset.name,
      category: preset.category,
      image: preset.url,
      title:
        previous.title.trim() === ''
          ? `Trip to ${preset.name.split(',')[0]}`
          : previous.title,
    }));

    setErrors((previous) => ({
      ...previous,
      destination: '',
      image: '',
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Trip title is required';
    }

    if (!formData.destination.trim()) {
      newErrors.destination = 'Destination is required';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }

    if (
      formData.startDate &&
      formData.endDate &&
      formData.endDate < formData.startDate
    ) {
      newErrors.endDate = 'End date cannot be before start date';
    }

    if (
      formData.budget === '' ||
      !Number.isFinite(Number(formData.budget)) ||
      Number(formData.budget) <= 0
    ) {
      newErrors.budget = 'Please enter a valid budget amount';
    }

    if (
      !Number.isFinite(Number(formData.travelers)) ||
      Number(formData.travelers) < 1 ||
      !Number.isInteger(Number(formData.travelers))
    ) {
      newErrors.travelers = 'Enter at least one traveler';
    }

    if (!formData.image.trim()) {
      newErrors.image = 'Image URL is required';
    } else {
      try {
        const imageUrl = new URL(formData.image);
        if (!['http:', 'https:'].includes(imageUrl.protocol)) {
          newErrors.image = 'Enter a valid HTTP or HTTPS image URL';
        }
      } catch {
        newErrors.image = 'Enter a valid image URL';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError('');

    if (!validate()) {
      return;
    }

    if (typeof onSubmit !== 'function') {
      setSubmitError(
        'The form submission handler is missing. Please check the parent page.'
      );
      return;
    }

    const tripData = {
      ...formData,
      title: formData.title.trim(),
      destination: formData.destination.trim(),
      budget: Number(formData.budget),
      travelers: Number(formData.travelers),
    };

    try {
      setIsSaving(true);
      await onSubmit(tripData);
    } catch (error) {
      setSubmitError(
        error?.message || 'Unable to save this trip. Please try again.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    navigate('/my-trip');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <Box sx={{ mb: 3 }}>
          <Typography color="error" role="alert">
            {submitError}
          </Typography>
        </Box>
      )}

      <Box
        sx={{
          mb: 4,
          p: 3,
          borderRadius: '20px',
          background:
            'linear-gradient(135deg, #FAF5FF 0%, #FDF2F8 50%, #FFF7ED 100%)',
          border: '1px solid rgba(226, 232, 240, 0.9)',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            mb: 1.5,
          }}
        >
          <AutoAwesomeIcon sx={{ color: '#8B5CF6', fontSize: 20 }} />

          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 700, color: '#1E293B' }}
          >
            Popular Destination Presets
          </Typography>
        </Box>

        <Typography
          variant="body2"
          sx={{ color: '#64748B', mb: 2 }}
        >
          Choose a destination to automatically fill in its image and category.
        </Typography>

        <Box
          sx={{
            display: 'flex',
            gap: 1.5,
            overflowX: 'auto',
            pb: 1,
            '&::-webkit-scrollbar': { height: 6 },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: '#CBD5E1',
              borderRadius: 3,
            },
          }}
        >
          {SAMPLE_DESTINATION_IMAGES.map((preset) => {
            const isSelected = formData.image === preset.url;

            return (
              <Box
                key={preset.name}
                role="button"
                tabIndex={0}
                onClick={() => handleSelectPreset(preset)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleSelectPreset(preset);
                  }
                }}
                sx={{
                  flexShrink: 0,
                  cursor: 'pointer',
                  p: 0.8,
                  borderRadius: '16px',
                  border: isSelected
                    ? '2px solid #8B5CF6'
                    : '1px solid #E2E8F0',
                  backgroundColor: '#FFFFFF',
                  boxShadow: isSelected
                    ? '0 6px 16px rgba(139, 92, 246, 0.25)'
                    : '0 2px 8px rgba(0,0,0,0.04)',
                  textAlign: 'center',
                  width: 115,
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    borderColor: '#A78BFA',
                  },
                }}
              >
                <Avatar
                  variant="rounded"
                  src={preset.url}
                  alt={preset.name}
                  sx={{
                    width: '100%',
                    height: 65,
                    borderRadius: '10px',
                    mb: 0.8,
                  }}
                />

                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    display: 'block',
                    color: isSelected ? '#7C3AED' : '#334155',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {preset.name.split(',')[0]}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>

      <Grid container spacing={4}>
        <Grid item xs={12} lg={7}>
          <Card
            sx={{
              borderRadius: '24px',
              p: { xs: 2.5, sm: 3.5 },
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(226, 232, 240, 0.8)',
              boxShadow: '0 10px 30px -4px rgba(139, 92, 246, 0.08)',
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 800, color: '#1E293B', mb: 3 }}
            >
              {isEdit ? 'Update Trip Details' : 'Create New Journey'}
            </Typography>

            <Grid container spacing={2.5}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Trip Title"
                  name="title"
                  placeholder="e.g. Cherry Blossoms & Ancient Shrines"
                  value={formData.title}
                  onChange={handleChange}
                  error={Boolean(errors.title)}
                  helperText={errors.title}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Destination (City, Country)"
                  name="destination"
                  placeholder="e.g. Kyoto, Japan"
                  value={formData.destination}
                  onChange={handleChange}
                  error={Boolean(errors.destination)}
                  helperText={errors.destination}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {CATEGORIES.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Start Date"
                  name="startDate"
                  InputLabelProps={{ shrink: true }}
                  value={formData.startDate}
                  onChange={handleChange}
                  error={Boolean(errors.startDate)}
                  helperText={errors.startDate}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="End Date"
                  name="endDate"
                  InputLabelProps={{ shrink: true }}
                  value={formData.endDate}
                  onChange={handleChange}
                  error={Boolean(errors.endDate)}
                  helperText={errors.endDate}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Estimated Budget (USD)"
                  name="budget"
                  placeholder="2500"
                  value={formData.budget}
                  onChange={handleChange}
                  error={Boolean(errors.budget)}
                  helperText={errors.budget}
                  inputProps={{ min: 1 }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AttachMoneyIcon sx={{ color: '#10B981' }} />
                      </InputAdornment>
                    ),
                  }}
                  required
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Number of Travelers"
                  name="travelers"
                  inputProps={{ min: 1, max: 50, step: 1 }}
                  value={formData.travelers}
                  onChange={handleChange}
                  error={Boolean(errors.travelers)}
                  helperText={errors.travelers}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <GroupOutlinedIcon sx={{ color: '#64748B' }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Trip Status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  {STATUSES.map((status) => (
                    <MenuItem key={status} value={status}>
                      {status}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Image URL"
                  name="image"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={handleChange}
                  error={Boolean(errors.image)}
                  helperText={
                    errors.image || 'Paste an image link or select a preset.'
                  }
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhotoCameraOutlinedIcon
                          sx={{ color: '#8B5CF6' }}
                        />
                      </InputAdornment>
                    ),
                  }}
                  required
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Trip Notes, Highlights & Packing Tips"
                  name="notes"
                  placeholder="Add travel highlights, hotel details, or packing tips..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>

            <Divider sx={{ my: 3 }} />

            <Box
              sx={{
                display: 'flex',
                gap: 2,
                justifyContent: 'flex-end',
                flexWrap: 'wrap',
              }}
            >
              <Button
                variant="outlined"
                startIcon={<CancelOutlinedIcon />}
                onClick={handleCancel}
                disabled={isSaving}
                sx={{
                  borderRadius: '12px',
                  borderColor: '#E2E8F0',
                  color: '#64748B',
                  px: 3,
                  py: 1.1,
                }}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                disabled={isSaving}
                sx={{
                  borderRadius: '12px',
                  background:
                    'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
                  px: 4,
                  py: 1.1,
                  fontWeight: 700,
                  '&:hover': {
                    background:
                      'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)',
                  },
                }}
              >
                {isSaving
                  ? 'Saving...'
                  : isEdit
                    ? 'Save Changes'
                    : 'Create Trip'}
              </Button>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} lg={5}>
          <Box sx={{ position: { lg: 'sticky' }, top: 100 }}>
            <Typography
              variant="subtitle2"
              sx={{
                fontWeight: 700,
                color: '#64748B',
                mb: 1.5,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              Live Trip Preview
            </Typography>

            <Card
              sx={{
                borderRadius: '24px',
                overflow: 'hidden',
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(226, 232, 240, 0.8)',
                boxShadow: '0 16px 36px -6px rgba(139, 92, 246, 0.16)',
              }}
            >
              <Box
                sx={{
                  position: 'relative',
                  height: 220,
                  backgroundColor: '#F1F5F9',
                }}
              >
                <Box
                  component="img"
                  src={formData.image || DEFAULT_IMAGE}
                  alt={formData.destination || 'Trip destination preview'}
                  onError={(event) => {
                    event.currentTarget.onerror = null;
                    event.currentTarget.src = DEFAULT_IMAGE;
                  }}
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />

                <Chip
                  label={formData.category || 'Cultural'}
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 14,
                    left: 14,
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    fontWeight: 700,
                    color: '#8B5CF6',
                  }}
                />

                <Chip
                  label={formData.status || 'Upcoming'}
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 14,
                    right: 14,
                    backgroundColor: 'rgba(139,92,246,0.9)',
                    color: '#FFFFFF',
                    fontWeight: 700,
                  }}
                />
              </Box>

              <CardContent sx={{ p: 3 }}>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.8,
                    color: '#8B5CF6',
                    mb: 1,
                  }}
                >
                  <LocationOnOutlinedIcon sx={{ fontSize: 18 }} />

                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    {formData.destination || 'Destination Name'}
                  </Typography>
                </Box>

                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 800,
                    color: '#1E293B',
                    mb: 2,
                    overflowWrap: 'anywhere',
                  }}
                >
                  {formData.title || 'Your Trip Title'}
                </Typography>

                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.2,
                    mb: 2.5,
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      color: '#64748B',
                    }}
                  >
                    <CalendarMonthOutlinedIcon
                      sx={{ fontSize: 18, color: '#94A3B8' }}
                    />

                    <Typography variant="body2">
                      {formData.startDate || 'Start Date'} —{' '}
                      {formData.endDate || 'End Date'}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      color: '#64748B',
                    }}
                  >
                    <GroupOutlinedIcon
                      sx={{ fontSize: 18, color: '#94A3B8' }}
                    />

                    <Typography variant="body2">
                      {formData.travelers}{' '}
                      {Number(formData.travelers) === 1
                        ? 'traveler'
                        : 'travelers'}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 2,
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{ color: '#94A3B8', fontWeight: 600 }}
                  >
                    ESTIMATED BUDGET
                  </Typography>

                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                      color: '#10B981',
                      overflowWrap: 'anywhere',
                    }}
                  >
                    ${Number(formData.budget || 0).toLocaleString()}
                  </Typography>
                </Box>

                {formData.notes && (
                  <>
                    <Divider sx={{ my: 2 }} />
                    <Typography
                      variant="body2"
                      sx={{ color: '#64748B', whiteSpace: 'pre-wrap' }}
                    >
                      {formData.notes}
                    </Typography>
                  </>
                )}
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TripForm;
