import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
  Chip,
  IconButton,
  Avatar,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button
} from '@mui/material';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import { useTrips } from '../context/TripContext';

const STATUS_CONFIG = {
  Upcoming: { color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
  Completed: { color: '#059669', bg: '#ECFDF5', border: '#A7F3D0' },
  Planning: { color: '#EA580C', bg: '#FFF7ED', border: '#FED7AA' },
};

const CATEGORY_COLORS = {
  Cultural: { bg: '#FCE7F3', color: '#DB2777' },
  Romantic: { bg: '#FDF2F8', color: '#E11D48' },
  Adventure: { bg: '#EFF6FF', color: '#2563EB' },
  Beach: { bg: '#ECFEFF', color: '#0891B2' },
  Nature: { bg: '#ECFDF5', color: '#059669' },
  'City Break': { bg: '#F5F3FF', color: '#7C3AED' },
};

const TripTable = ({ trips }) => {
  const navigate = useNavigate();
  const { deleteTrip } = useTrips();
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  const calculateDays = (start, end) => {
    if (!start || !end) return '';
    const diffTime = Math.abs(new Date(end) - new Date(start));
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    return `${diffDays} days`;
  };

  const handleDeleteClick = (trip) => {
    setSelectedTrip(trip);
    setDeleteOpen(true);
  };

  // const handleConfirmDelete = () => {
  //   if (selectedTrip) {
  //     deleteTrip(selectedTrip.id);
  //     setDeleteOpen(false);
  //     setSelectedTrip(null);
  //   }
  // };


  
const handleConfirmDelete = async () => {
  if (!selectedTrip) return;

  try {
    await deleteTrip(selectedTrip.id);
    setDeleteOpen(false);
    setSelectedTrip(null);
  } catch (error) {
    console.error('Failed to delete trip:', error);
    alert('Unable to delete trip. Please try again.');
  }
};


  if (!trips || trips.length === 0) {
    return (
      <Paper
        sx={{
          p: 6,
          textAlign: 'center',
          borderRadius: '20px',
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
        }}
      >
        <Typography variant="h6" sx={{ color: '#64748B', fontWeight: 600 }}>
          No trips found
        </Typography>
        <Typography variant="body2" sx={{ color: '#94A3B8', mt: 0.5 }}>
          Create your first travel plan to get started!
        </Typography>
      </Paper>
    );
  }

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{
          borderRadius: '20px',
          border: '1px solid rgba(226, 232, 240, 0.8)',
          boxShadow: '0 8px 30px -4px rgba(139, 92, 246, 0.08)',
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
        }}
      >
        <Table sx={{ minWidth: 700 }} aria-label="trips table">
          <TableHead sx={{ backgroundColor: '#FAF8FD' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700, color: '#475569', fontSize: '0.85rem', py: 2 }}>
                Trip & Destination
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#475569', fontSize: '0.85rem', py: 2 }}>
                Category
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#475569', fontSize: '0.85rem', py: 2 }}>
                Dates & Duration
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#475569', fontSize: '0.85rem', py: 2 }}>
                Travelers
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#475569', fontSize: '0.85rem', py: 2 }}>
                Budget
              </TableCell>
              <TableCell sx={{ fontWeight: 700, color: '#475569', fontSize: '0.85rem', py: 2 }}>
                Status
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 700, color: '#475569', fontSize: '0.85rem', py: 2 }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {trips.map((trip) => {
              const status = STATUS_CONFIG[trip.status] || STATUS_CONFIG.Planning;
              const cat = CATEGORY_COLORS[trip.category] || { bg: '#F1F5F9', color: '#475569' };

              return (
                <TableRow
                  key={trip.id}
                  hover
                  sx={{
                    transition: 'background-color 0.2s',
                    '&:hover': { backgroundColor: 'rgba(245, 243, 255, 0.5)' },
                    '&:last-child td, &:last-child th': { border: 0 },
                  }}
                >
                  {/* Destination & Title */}
                  <TableCell sx={{ py: 2.2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar
                        variant="rounded"
                        src={trip.image}
                        alt={trip.destination}
                        sx={{
                          width: 54,
                          height: 54,
                          borderRadius: '12px',
                          boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
                        }}
                      />
                      <Box>
                        <Typography
                          variant="subtitle1"
                          sx={{
                            fontWeight: 700,
                            color: '#1E293B',
                            fontSize: '0.95rem',
                            lineHeight: 1.2,
                            cursor: 'pointer',
                            '&:hover': { color: '#8B5CF6' },
                          }}
                          onClick={() => navigate(`/trip-details/${trip.id}`)}
                        >
                          {trip.title}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5, color: '#64748B' }}>
                          <LocationOnOutlinedIcon sx={{ fontSize: 15, color: '#A78BFA' }} />
                          <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                            {trip.destination}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </TableCell>

                  {/* Category */}
                  <TableCell sx={{ py: 2.2 }}>
                    <Chip
                      label={trip.category || 'General'}
                      size="small"
                      sx={{
                        backgroundColor: cat.bg,
                        color: cat.color,
                        fontWeight: 700,
                        fontSize: '0.75rem',
                      }}
                    />
                  </TableCell>

                  {/* Dates */}
                  <TableCell sx={{ py: 2.2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#334155', fontSize: '0.85rem' }}>
                      {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                      {calculateDays(trip.startDate, trip.endDate)}
                    </Typography>
                  </TableCell>

                  {/* Travelers */}
                  <TableCell sx={{ py: 2.2 }}>
                    <Typography variant="body2" sx={{ color: '#475569', fontWeight: 600 }}>
                      {trip.travelers} {Number(trip.travelers) === 1 ? 'person' : 'people'}
                    </Typography>
                  </TableCell>

                  {/* Budget */}
                  <TableCell sx={{ py: 2.2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 800, color: '#10B981', fontSize: '0.95rem' }}>
                      ${Number(trip.budget || 0).toLocaleString()}
                    </Typography>
                  </TableCell>

                  {/* Status */}
                  <TableCell sx={{ py: 2.2 }}>
                    <Chip
                      label={trip.status}
                      size="small"
                      sx={{
                        backgroundColor: status.bg,
                        color: status.color,
                        border: `1px solid ${status.border}`,
                        fontWeight: 700,
                        fontSize: '0.74rem',
                      }}
                    />
                  </TableCell>

                  {/* Actions */}
                  <TableCell align="right" sx={{ py: 2.2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 0.5 }}>
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          onClick={() => navigate(`/trip-details/${trip.id}`)}
                          sx={{
                            color: '#64748B',
                            '&:hover': { backgroundColor: '#EDE9FE', color: '#7C3AED' },
                          }}
                        >
                          <VisibilityOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Edit Trip">
                        <IconButton
                          size="small"
                          onClick={() => navigate(`/edit-trip/${trip.id}`)}
                          sx={{
                            color: '#64748B',
                            '&:hover': { backgroundColor: '#FCE7F3', color: '#EC4899' },
                          }}
                        >
                          <EditOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Delete Trip">
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteClick(trip)}
                          sx={{
                            color: '#94A3B8',
                            '&:hover': { backgroundColor: '#FEE2E2', color: '#EF4444' },
                          }}
                        >
                          <DeleteOutlineOutlinedIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        PaperProps={{ sx: { borderRadius: '20px', p: 1.5 } }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: '#1E293B', pb: 1 }}>
          Confirm Trip Removal
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: '#64748B' }}>
            Are you sure you want to remove <strong>"{selectedTrip?.title}"</strong>? This will delete the itinerary permanently.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDeleteOpen(false)} sx={{ color: '#64748B', fontWeight: 600 }}>
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            color="error"
            sx={{
              borderRadius: '10px',
              fontWeight: 700,
              backgroundColor: '#EF4444',
              '&:hover': { backgroundColor: '#DC2626' },
            }}
          >
            Delete Trip
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default TripTable;
