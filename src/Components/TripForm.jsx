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
  Alert,
  Divider,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { SAMPLE_DESTINATION_IMAGES } from '../context/TripContext';

const CATEGORIES = ['Cultural', 'Romantic', 'Adventure', 'Beach', 'Nature', 'City Break'];
const STATUSES = ['Upcoming', 'Planning', 'Completed'];

const TripForm = ({ initialData, onSubmit, isEdit = false }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        destination: initialData.destination || '',
        category: initialData.category || 'Cultural',
        startDate: initialData.startDate || '',
        endDate: initialData.endDate || '',
        budget: initialData.budget || '',
        travelers: initialData.travelers || 1,
        status: initialData.status || 'Upcoming',
        image: initialData.image || '',
        notes: initialData.notes || '',
      });
    } else {
      // Default initial image preset
      setFormData(prev => ({
        ...prev,
        destination: SAMPLE_DESTINATION_IMAGES[0].name,
        category: SAMPLE_DESTINATION_IMAGES[0].category,
        image: SAMPLE_DESTINATION_IMAGES[0].url,
        title: 'Spring Voyage to Kyoto',
        startDate: new Date().toISOString().split('T')[0],
        endDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
        budget: 2500,
        travelers: 2,
      }));
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSelectPreset = (preset) => {
    setFormData(prev => ({
      ...prev,
      destination: preset.name,
      category: preset.category,
      image: preset.url,
      title: prev.title || `Trip to ${preset.name.split(',')[0]}`,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Trip title is required';
    if (!formData.destination.trim()) newErrors.destination = 'Destination is required';
    if (!formData.startDate) newErrors.startDate = 'Start date is required';
    if (!formData.endDate) newErrors.endDate = 'End date is required';
    if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
      newErrors.endDate = 'End date cannot be before start date';
    }
    if (!formData.budget || Number(formData.budget) <= 0) {
      newErrors.budget = 'Please enter a valid budget amount';
    }
    if (!formData.image.trim()) {
      newErrors.image = 'Image URL is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...formData,
      budget: Number(formData.budget),
      travelers: Number(formData.travelers) || 1,
    });
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      {/* Quick Destination Presets */}
      <Box
        sx={{
          mb: 4,
          p: 3,
          borderRadius: '20px',
          background: 'linear-gradient(135deg, #FAF5FF 0%, #FDF2F8 50%, #FFF7ED 100%)',
          border: '1px solid rgba(226, 232, 240, 0.9)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          <AutoAwesomeIcon sx={{ color: '#8B5CF6', fontSize: 20 }} />
          <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1E293B', fontSize: '1rem' }}>
            Popular Destinations Presets
          </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: '#64748B', mb: 2, fontSize: '0.85rem' }}>
          Click any destination below to auto-fill beautiful photos and travel recommendations:
        </Typography>

        <Box
          sx={{
            display: 'flex',
            gap: 1.5,
            overflowX: 'auto',
            pb: 1,
            '::-webkit-scrollbar': { height: 6 },
            '::-webkit-scrollbar-thumb': { backgroundColor: '#CBD5E1', borderRadius: 3 },
          }}
        >
          {SAMPLE_DESTINATION_IMAGES.map((preset) => {
            const isSelected = formData.image === preset.url;
            return (
              <Box
                key={preset.name}
                onClick={() => handleSelectPreset(preset)}
                sx={{
                  flexShrink: 0,
                  cursor: 'pointer',
                  p: 0.8,
                  borderRadius: '16px',
                  border: isSelected ? '2px solid #8B5CF6' : '1px solid rgba(226, 232, 240, 0.8)',
                  backgroundColor: '#FFFFFF',
                  boxShadow: isSelected ? '0 6px 16px rgba(139, 92, 246, 0.25)' : '0 2px 8px rgba(0,0,0,0.04)',
                  transition: 'all 0.2s ease',
                  textAlign: 'center',
                  width: 110,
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
                  sx={{ width: '100%', height: 60, borderRadius: '10px', mb: 0.8 }}
                />
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 700,
                    display: 'block',
                    fontSize: '0.72rem',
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

      {/* Main Form Fields and Live Preview Grid */}
      <Grid container spacing={4}>
        {/* Left Inputs Column */}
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
            <Typography variant="h6" sx={{ fontWeight: 800, color: '#1E293B', mb: 3 }}>
              {isEdit ? 'Update Trip Details' : 'Create New Journey'}
            </Typography>

            <Grid container spacing={2.5}>
              {/* Title */}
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

              {/* Destination */}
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

              {/* Category */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  select
                  label="Category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {CATEGORIES.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      {cat}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              {/* Dates */}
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

              {/* Budget & Travelers */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="number"
                  label="Estimated Budget (USD $)"
                  name="budget"
                  placeholder="2500"
                  value={formData.budget}
                  onChange={handleChange}
                  error={Boolean(errors.budget)}
                  helperText={errors.budget}
                  InputProps={{
                    startAdornment: <AttachMoneyIcon sx={{ color: '#10B981', mr: 0.5 }} />,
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
                  inputProps={{ min: 1, max: 50 }}
                  value={formData.travelers}
                  onChange={handleChange}
                  InputProps={{
                    startAdornment: <GroupOutlinedIcon sx={{ color: '#64748B', mr: 0.5 }} />,
                  }}
                />
              </Grid>

              {/* Status */}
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

              {/* Image URL */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Image URL"
                  name="image"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={handleChange}
                  error={Boolean(errors.image)}
                  helperText={errors.image || 'Paste image link or pick from presets above'}
                  InputProps={{
                    startAdornment: <PhotoCameraOutlinedIcon sx={{ color: '#8B5CF6', mr: 0.5 }} />,
                  }}
                  required
                />
              </Grid>

              {/* Notes */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Trip Notes, Highlights & Packing Tips"
                  name="notes"
                  placeholder="Describe your planned highlights, flight info, hotel reservations, or must-see spots..."
                  value={formData.notes}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>

            {/* Form Action Buttons */}
            <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                startIcon={<CancelOutlinedIcon />}
                onClick={() => navigate('/my-trip')}
                sx={{
                  borderRadius: '12px',
                  borderColor: '#E2E8F0',
                  color: '#64748B',
                  px: 3,
                  py: 1.1,
                  '&:hover': {
                    borderColor: '#CBD5E1',
                    backgroundColor: '#F8FAFC',
                  },
                }}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                sx={{
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #8B5CF6 0%, #EC4899 100%)',
                  px: 4,
                  py: 1.1,
                  fontWeight: 700,
                  boxShadow: '0 8px 20px rgba(139, 92, 246, 0.25)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #7C3AED 0%, #DB2777 100%)',
                  },
                }}
              >
                {isEdit ? 'Save Changes' : 'Create Trip'}
              </Button>
            </Box>
          </Card>
        </Grid>

        {/* Right Live Preview Column */}
        <Grid item xs={12} lg={5}>
          <Box sx={{ position: { lg: 'sticky' }, top: 100 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#64748B', mb: 1.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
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
              {/* Preview Image */}
              <Box sx={{ position: 'relative', height: 220, backgroundColor: '#F1F5F9' }}>
                <img
                  src={formData.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80'}
                  alt="Preview"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={(e) => {
                    e.target.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80';
                  }}
                />
                <Chip
                  label={formData.category || 'Cultural'}
                  size="small"
                  sx={{
                    position: 'absolute',
                    top: 14,
                    left: 14,
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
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
                    backgroundColor: 'rgba(139, 92, 246, 0.9)',
                    color: '#FFFFFF',
                    fontWeight: 700,
                  }}
                />
              </Box>

              <CardContent sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, color: '#8B5CF6', mb: 1 }}>
                  <LocationOnOutlinedIcon sx={{ fontSize: 18 }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                    {formData.destination || 'Destination Name'}
                  </Typography>
                </Box>

                <Typography variant="h6" sx={{ fontWeight: 800, color: '#1E293B', mb: 2, fontSize: '1.25rem' }}>
                  {formData.title || 'Your Trip Title'}
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, mb: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#64748B' }}>
                    <CalendarMonthOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
                    <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                      {formData.startDate || 'Start Date'} — {formData.endDate || 'End Date'}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#64748B' }}>
                    <GroupOutlinedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
                    <Typography variant="body2" sx={{ fontSize: '0.85rem' }}>
                      {formData.travelers} {Number(formData.travelers) === 1 ? 'traveler' : 'travelers'}
                    </Typography>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600 }}>
                    ESTIMATED BUDGET
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#10B981' }}>
                    ${Number(formData.budget || 0).toLocaleString()}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TripForm;