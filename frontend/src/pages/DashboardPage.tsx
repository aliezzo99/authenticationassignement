import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  CardActionArea,
  Chip,
  Box,
  CircularProgress,
} from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import Layout from '../components/common/Layout';
import type { Employee } from '../types';
import api from '../services/api';
import { useAuth } from '../contexts/AuthContext';

const DashboardPage = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const data = await api.getEmployees();
      setEmployees(data);
    } catch (error) {
      console.error('Failed to load employees:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Typography variant="h4" gutterBottom>
        Employees
      </Typography>
      <Typography variant="body2" color="text.secondary" gutterBottom sx={{ mb: 3 }}>
        {user?.role === 'Manager' && 'You can view and edit all employee profiles (Manager, Employee, CoWorker).'}
        {user?.role === 'Employee' && 'You can only view and edit your own profile.'}
        {user?.role === 'CoWorker' && 'You can view your own profile and all employee profiles, and leave feedback.'}
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        {employees.map((employee) => (
          <Box key={employee.id} sx={{ flex: '1 1 300px', maxWidth: '400px' }}>
            <Card>
              <CardActionArea onClick={() => navigate(`/employees/${employee.id}`)}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <PersonIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="h6">
                      {employee.firstName} {employee.lastName}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {employee.position || 'No position'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {employee.department || 'No department'}
                  </Typography>
                  {user?.employeeId === employee.id && (
                    <Chip label="You" color="primary" size="small" sx={{ mt: 1 }} />
                  )}
                </CardContent>
              </CardActionArea>
            </Card>
          </Box>
        ))}
      </Box>
    </Layout>
  );
};

export default DashboardPage;
