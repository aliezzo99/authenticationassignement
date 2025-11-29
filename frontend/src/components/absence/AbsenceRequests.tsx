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
  Alert,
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
import PageCard from '../common/PageCard';
import FormTextField from '../common/FormTextField';
import LoadingButton from '../common/LoadingButton';
import api from '../../services/api';

const AbsenceRequests = () => {
  const { user } = useAuth();
  const [absences, setAbsences] = useState<AbsenceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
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
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      await api.createAbsenceRequest(formData);
      setSuccess('Absence request submitted successfully!');
      setFormData({ startDate: '', endDate: '', reason: '' });
      setDialogOpen(false);
      loadAbsences();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit absence request');
    } finally {
      setSubmitting(false);
    }
  };

  const handleApprove = async (id: number) => {
    try {
      await api.updateAbsenceStatus(id, { status: 'Approved' });
      setSuccess('Absence request approved!');
      loadAbsences();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to approve request');
    }
  };

  const handleReject = async (id: number) => {
    try {
      await api.updateAbsenceStatus(id, { status: 'Rejected' });
      setSuccess('Absence request rejected!');
      loadAbsences();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to reject request');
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
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
          <CircularProgress />
        </Box>
      ) : absences.length === 0 ? (
        <Alert severity="info">No absence requests found.</Alert>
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
                <FormTextField
                  label="Start Date"
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                  required
                />
                <FormTextField
                  label="End Date"
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  InputLabelProps={{ shrink: true }}
                  required
                />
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
