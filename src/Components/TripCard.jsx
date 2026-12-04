import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Tooltip
} from '@mui/material';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import GroupOutlinedIcon from '@mui/icons-material/GroupOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useTrips } from '../context/TripContext';

const STATUS_CONFIG = {
  Upcoming: {
    color: '#8B5CF6',
    bg: '#F5F3FF',
    border: '#DDD6FE',
  },
  Completed: {
    color: '#059669',
    bg: '#ECFDF5',
    border: '#A7F3D0',
  },
  Planning: {
    color: '#EA580C',
    bg: '#FFF7ED',
    border: '#FED7AA',
  },
};

const CATEGORY_COLORS = {
  Cultural: { bg: '#FCE7F3', color: '#DB2777' },
  Romantic: { bg: '#FDF2F8', color: '#E11D48' },
  Adventure: { bg: '#EFF6FF', color: '#2563EB' },
  Beach: { bg: '#ECFEFF', color: '#0891B2' },
  Nature: { bg: '#ECFDF5', color: '#059669' },
  'City Break': { bg: '#F5F3FF', color: '#7C3AED' },
};

const TripCard = ({ trip }) => {
  const navigate = useNavigate();
  const { deleteTrip } = useTrips();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const statusStyle = STATUS_CONFIG[trip.status] || STATUS_CONFIG.Planning;
  const categoryStyle = CATEGORY_COLORS[trip.category] || { bg: '#F1F5F9', color: '#475569' };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  

  
const handleDeleteConfirm = async () => {
  try {
    await deleteTrip(trip.id);
    setDeleteOpen(false);
  } catch (error) {
    console.error('Failed to delete trip:', error);
    alert('Unable to delete trip. Please try again.');
  }
};


  return (
    <>
      <Card
        sx={{
          borderRadius: '22px',
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
          border: '1px solid rgba(226, 232, 240, 0.8)',
          boxShadow: '0 8px 24px -4px rgba(139, 92, 246, 0.08)',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          width:'100%',
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          '&:hover': {
            transform: 'translateY(-6px)',
            boxShadow: '0 20px 35px -8px rgba(139, 92, 246, 0.18)',
            borderColor: 'rgba(167, 139, 250, 0.5)',
            '& .trip-card-image': {
              transform: 'scale(1.06)',
            },
          },
        }}
      >
        {/* Image Container with Badges */}
        <Box sx={{ position: 'relative', overflow: 'hidden', height: 210 }}>
          <CardMedia
            component="img"
            image={trip.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80'}
            alt={trip.title}
            className="trip-card-image"
            sx={{
              height: '100%',
              width: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s ease',
            }}
          />
          {/* Subtle gradient overlay */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.4) 100%)',
            }}
          />

          {/* Category Chip */}
          <Chip
            label={trip.category || 'Travel'}
            size="small"
            sx={{
              position: 'absolute',
              top: 14,
              left: 14,
              backgroundColor: categoryStyle.bg,
              color: categoryStyle.color,
              fontWeight: 700,
              fontSize: '0.74rem',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.6)',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            }}
          />

          {/* Status Badge */}
          <Chip
            label={trip.status}
            size="small"
            sx={{
              position: 'absolute',
              top: 14,
              right: 14,
              backgroundColor: statusStyle.bg,
              color: statusStyle.color,
              fontWeight: 700,
              fontSize: '0.74rem',
              border: `1px solid ${statusStyle.border}`,
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            }}
          />

          {/* Budget Floating Pill */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 12,
              right: 14,
              backgroundColor: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(8px)',
              px: 1.4,
              py: 0.4,
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              fontWeight: 800,
              fontSize: '0.85rem',
              color: '#1E293B',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            }}
          >
            <AttachMoneyIcon sx={{ fontSize: 16, color: '#10B981', ml: -0.5 }} />
            {Number(trip.budget || 0).toLocaleString()}
          </Box>
        </Box>

        {/* Card Body */}
        <CardContent sx={{ p: 2.8, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
          {/* Destination */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7, color: '#8B5CF6', mb: 1 }}>
            <LocationOnOutlinedIcon sx={{ fontSize: 18 }} />
            <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.85rem' }}>
              {trip.destination}
            </Typography>
          </Box>

          {/* Title */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontSize: '1.15rem',
              lineHeight: 1.35,
              color: '#1E293B',
              mb: 1.5,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '2.7em',
            }}
          >
            {trip.title}
          </Typography>

          {/* Meta Info: Dates & Travelers */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#64748B' }}>
              <CalendarMonthOutlinedIcon sx={{ fontSize: 17, color: '#94A3B8' }} />
              <Typography variant="body2" sx={{ fontSize: '0.82rem', fontWeight: 500 }}>
                {formatDate(trip.startDate)} — {formatDate(trip.endDate)}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#64748B' }}>
              <GroupOutlinedIcon sx={{ fontSize: 17, color: '#94A3B8' }} />
              <Typography variant="body2" sx={{ fontSize: '0.82rem', fontWeight: 500 }}>
                {trip.travelers} {Number(trip.travelers) === 1 ? 'traveler' : 'travelers'}
              </Typography>
            </Box>
          </Box>

          {/* Actions Footer */}
          <Box
            sx={{
              mt: 'auto',
              pt: 2,
              borderTop: '1px solid rgba(241, 245, 249, 0.9)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Button
              size="small"
              endIcon={<ArrowForwardIcon fontSize="small" />}
              onClick={() => navigate(`/trip-details/${trip.id}`)}
              sx={{
                color: '#8B5CF6',
                fontWeight: 700,
                fontSize: '0.84rem',
                p: '4px 10px',
                borderRadius: '8px',
                '&:hover': {
                  backgroundColor: '#F5F3FF',
                  color: '#7C3AED',
                },
              }}
            >
              Details
            </Button>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Tooltip title="Edit Trip">
                <IconButton
                  size="small"
                  onClick={() => navigate(`/edit-trip/${trip.id}`)}
                  sx={{
                    color: '#64748B',
                    '&:hover': {
                      backgroundColor: '#FCE7F3',
                      color: '#EC4899',
                    },
                  }}
                >
                  <EditOutlinedIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Delete Trip">
                <IconButton
                  size="small"
                  onClick={() => setDeleteOpen(true)}
                  sx={{
                    color: '#94A3B8',
                    '&:hover': {
                      backgroundColor: '#FEE2E2',
                      color: '#EF4444',
                    },
                  }}
                >
                  <DeleteOutlineOutlinedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        PaperProps={{
          sx: {
            borderRadius: '20px',
            p: 1.5,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: '#1E293B', pb: 1 }}>
          Delete Trip?
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: '#64748B' }}>
            Are you sure you want to delete <strong>"{trip.title}"</strong> ({trip.destination})? This action cannot be undone.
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
            sx={{
              borderRadius: '10px',
              fontWeight: 700,
              backgroundColor: '#EF4444',
              '&:hover': { backgroundColor: '#DC2626' },
            }}
          >
            Yes, Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default TripCard;