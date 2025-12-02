import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Box,
  Stack,
  CircularProgress,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import type { AbsenceRequest, CreateAbsenceRequest } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';
import PageCard from '../common/PageCard';
import FormTextField from '../common/FormTextField';
import FormDatePicker from '../common/FormDatePicker';
import LoadingButton from '../common/LoadingButton';
import api from '../../services/api';
import dayjs from 'dayjs';

const AbsenceRequests = () => {
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [absences, setAbsences] = useState<AbsenceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState<CreateAbsenceRequest>({
    startDate: '',
    endDate: '',
    reason: '',
  });

  const isEmployee = user?.role === 'Employee';
  const isManager = user?.role === 'Manager';

  useEffect(() => {
    loadAbsences();
  }, []);

  const loadAbsences = async () => {
    setLoading(true);
    try {
      const data = await api.getAbsenceRequests();
      setAbsences(data);
    } catch (error) {
      console.error('Failed to load absence requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Validate dates
    if (!formData.startDate || !formData.endDate) {
      showError('Please select both start and end dates');
      setSubmitting(false);
      return;
    }

    const startDate = dayjs(formData.startDate);
    const endDate = dayjs(formData.endDate);
    const today = dayjs().startOf('day');

    // Validate dates are not in the past
    if (startDate.isBefore(today)) {
      showError('Start date must be today or in the future');
      setSubmitting(false);
      return;
    }

    if (endDate.isBefore(today)) {
      showError('End date must be today or in the future');
      setSubmitting(false);
      return;
    }

    // Validate end date is after start date
    if (endDate.isBefore(startDate)) {
      showError('End date must be after or equal to start date');
      setSubmitting(false);
      return;
    }

    try {
      await api.createAbsenceRequest(formData);
      showSuccess('Absence request submitted successfully!');
      setFormData({ startDate: '', endDate: '', reason: '' });
      setDialogOpen(false);
      loadAbsences();
    } catch (err: any) {
      showError(err.response?.data?.message || 'Failed to submit absence request');
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = async (id: number) => {
    try {
      await api.updateAbsenceStatus(id, { status: 'Approved' });
      showSuccess('Absence request approved!');
      loadAbsences();
    } catch (err: any) {
      showError(err.response?.data?.message || 'Failed to approve request');
    }
  };

  const handleReject = async (id: number) => {
    try {
      await api.updateAbsenceStatus(id, { status: 'Rejected' });
      showSuccess('Absence request rejected!');
      loadAbsences();
    } catch (err: any) {
      showError(err.response?.data?.message || 'Failed to reject request');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Approved':
        return 'success';
      case 'Rejected':
        return 'error';
      default:
        return 'warning';
    }
  };

  return (
    <PageCard
      title="Absence Requests"
      action={
        isEmployee ? (
          <Button variant="contained" onClick={() => setDialogOpen(true)}>
            New Request
          </Button>
        ) : null
      }
    >
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
          <CircularProgress />
        </Box>
      ) : absences.length === 0 ? (
        <Box sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
          No absence requests found.
        </Box>
      ) : (
        <TableContainer component={Paper} variant="outlined">
          <Table>
            <TableHead>
              <TableRow>
                {isManager && <TableCell>Employee</TableCell>}
                <TableCell>Start Date</TableCell>
                <TableCell>End Date</TableCell>
                <TableCell>Reason</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Requested</TableCell>
                {isManager && <TableCell>Actions</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {absences.map((absence) => (
                <TableRow key={absence.id}>
                  {isManager && <TableCell>{absence.employeeName}</TableCell>}
                  <TableCell>{new Date(absence.startDate).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(absence.endDate).toLocaleDateString()}</TableCell>
                  <TableCell>{absence.reason}</TableCell>
                  <TableCell>
                    <Chip
                      label={absence.status}
                      color={getStatusColor(absence.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{new Date(absence.requestedAt).toLocaleDateString()}</TableCell>
                  {isManager && (
                    <TableCell>
                      {absence.status === 'Pending' && (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button
                            size="small"
                            variant="outlined"
                            color="success"
                            onClick={() => handleApprove(absence.id)}
                          >
                            Approve
                          </Button>
                          <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            onClick={() => handleReject(absence.id)}
                          >
                            Reject
                          </Button>
                        </Box>
                      )}
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {/* New Absence Request Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit}>
          <DialogTitle>New Absence Request</DialogTitle>
          <DialogContent>
            <Stack spacing={1} sx={{ mt: 1 }}>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box sx={{ flex: 1 }}>
                  <FormDatePicker
                    label="Start Date"
                    value={formData.startDate || null}
                    onChange={(value) => setFormData({ ...formData, startDate: value || '' })}
                    disablePast
                    required
                    helperText="Must be today or in the future"
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <FormDatePicker
                    label="End Date"
                    value={formData.endDate || null}
                    onChange={(value) => setFormData({ ...formData, endDate: value || '' })}
                    disablePast
                    minDate={formData.startDate ? dayjs(formData.startDate) : undefined}
                    required
                    helperText="Must be after or equal to start date"
                  />
                </Box>
              </Box>
              <FormTextField
                label="Reason"
                multiline
                rows={3}
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                required
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
            <LoadingButton type="submit" variant="contained" loading={submitting}>
              Submit Request
            </LoadingButton>
          </DialogActions>
        </form>
      </Dialog>
    </PageCard>
  );
};

export default AbsenceRequests;
