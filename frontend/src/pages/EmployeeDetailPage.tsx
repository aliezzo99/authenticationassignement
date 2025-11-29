import { useParams, useNavigate } from 'react-router-dom';
import { Button, Box } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Layout from '../components/common/Layout';
import EmployeeProfile from '../components/employee/EmployeeProfile';
import FeedbackList from '../components/feedback/FeedbackList';
import AbsenceRequests from '../components/absence/AbsenceRequests';
import { useAuth } from '../contexts/AuthContext';

const EmployeeDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const employeeId = parseInt(id || '0');

  const isOwnProfile = user?.employeeId === employeeId;
  const isEmployee = user?.role === 'Employee';

  return (
    <Layout>
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/dashboard')}
        >
          Back to Employees
        </Button>
      </Box>

      <EmployeeProfile employeeId={employeeId} />

      <FeedbackList employeeId={employeeId} />

      {/* Show absence requests only for the employee's own profile or for employees */}
      {(isOwnProfile || isEmployee) && <AbsenceRequests />}
    </Layout>
  );
};

export default EmployeeDetailPage;
