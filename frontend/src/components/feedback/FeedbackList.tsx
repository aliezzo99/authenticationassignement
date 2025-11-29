import { useState, useEffect } from 'react';
import {
  List,
  ListItem,
  ListItemText,
  Typography,
  Alert,
  Box,
  Divider,
  CircularProgress,
} from '@mui/material';
import type { Feedback, CreateFeedback } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import PageCard from '../common/PageCard';
import FormTextField from '../common/FormTextField';
import LoadingButton from '../common/LoadingButton';
import api from '../../services/api';

interface FeedbackListProps {
  employeeId: number;
}

const FeedbackList = ({ employeeId }: FeedbackListProps) => {
  const { user } = useAuth();
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [newFeedback, setNewFeedback] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingList, setLoadingList] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const canLeaveFeedback = user?.role === 'CoWorker' || user?.role === 'Manager';

  useEffect(() => {
    loadFeedbacks();
  }, [employeeId]);

  const loadFeedbacks = async () => {
    setLoadingList(true);
    try {
      const data = await api.getFeedbackForEmployee(employeeId);
      setFeedbacks(data);
    } catch (error) {
      console.error('Failed to load feedbacks:', error);
    } finally {
      setLoadingList(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const feedbackData: CreateFeedback = {
        employeeId,
        content: newFeedback,
      };
      await api.createFeedback(feedbackData);
      setSuccess('Feedback submitted successfully!');
      setNewFeedback('');
      loadFeedbacks();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageCard title="Feedback">
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

      {canLeaveFeedback && (
        <Box sx={{ mb: 3 }}>
          <form onSubmit={handleSubmit}>
            <FormTextField
              label="Leave Feedback"
              multiline
              rows={3}
              value={newFeedback}
              onChange={(e) => setNewFeedback(e.target.value)}
              placeholder="Share your thoughts about this colleague..."
              required
            />
            <LoadingButton
              type="submit"
              variant="contained"
              loading={loading}
              sx={{ mt: 1 }}
            >
              Submit Feedback
            </LoadingButton>
          </form>
          <Divider sx={{ my: 3 }} />
        </Box>
      )}

      {loadingList ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
          <CircularProgress />
        </Box>
      ) : feedbacks.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No feedback yet.
        </Typography>
      ) : (
        <List>
          {feedbacks.map((feedback, index) => (
            <Box key={feedback.id}>
              <ListItem alignItems="flex-start" sx={{ px: 0 }}>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="subtitle2">
                        {feedback.fromUserName}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {new Date(feedback.createdAt).toLocaleDateString()}
                      </Typography>
                    </Box>
                  }
                  secondary={
                    <Typography variant="body2" color="text.primary">
                      {feedback.content}
                    </Typography>
                  }
                />
              </ListItem>
              {index < feedbacks.length - 1 && <Divider />}
            </Box>
          ))}
        </List>
      )}
    </PageCard>
  );
};

export default FeedbackList;
