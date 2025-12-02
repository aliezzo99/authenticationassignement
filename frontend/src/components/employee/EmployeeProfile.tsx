import { useState, useEffect } from 'react';
import { Stack, Box } from '@mui/material';
import type { Employee, UpdateEmployee } from '../../types';
import { useAuth } from '../../contexts/AuthContext';
import { useNotification } from '../../contexts/NotificationContext';
import PageCard from '../common/PageCard';
import FormTextField from '../common/FormTextField';
import FormDatePicker from '../common/FormDatePicker';
import LoadingButton from '../common/LoadingButton';
import api from '../../services/api';
import dayjs from 'dayjs';

interface EmployeeProfileProps {
  employeeId: number;
  onUpdate?: () => void;
}

const EmployeeProfile = ({ employeeId, onUpdate }: EmployeeProfileProps) => {
  const { user } = useAuth();
  const { showSuccess, showError } = useNotification();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [formData, setFormData] = useState<UpdateEmployee>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    salary: 0,
    position: '',
    department: '',
    hireDate: '',
    dateOfBirth: '',
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const canEdit = user?.role === 'Manager' || employee?.userId === user?.userId;
  const canViewSensitiveData = user?.role === 'Manager' || employee?.userId === user?.userId;

  useEffect(() => {
    loadEmployee();
  }, [employeeId]);

  const loadEmployee = async () => {
    try {
      const data = await api.getEmployee(employeeId);
      setEmployee(data);
      setFormData({
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone || '',
        address: data.address || '',
        salary: data.salary || 0,
        position: data.position || '',
        department: data.department || '',
        hireDate: data.hireDate || '',
        dateOfBirth: data.dateOfBirth || '',
      });
    } catch (error) {
      console.error('Failed to load employee:', error);
    }
  };

  const handleChange = (field: keyof UpdateEmployee, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validate dates are in the past
    if (formData.hireDate && dayjs(formData.hireDate).isAfter(dayjs())) {
      showError('Hire date must be in the past');
      setLoading(false);
      return;
    }
    if (formData.dateOfBirth && dayjs(formData.dateOfBirth).isAfter(dayjs())) {
      showError('Date of birth must be in the past');
      setLoading(false);
      return;
    }

    try {
      await api.updateEmployee(employeeId, formData);
      showSuccess('Profile updated successfully!');
      setIsEditing(false);
      loadEmployee();
      onUpdate?.();
    } catch (err: any) {
      showError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (!employee) return null;

  return (
    <PageCard
      title="Employee Profile"
      action={
        canEdit && !isEditing ? (
          <LoadingButton variant="outlined" onClick={() => setIsEditing(true)}>
            Edit
          </LoadingButton>
        ) : null
      }
    >
      <form onSubmit={handleSubmit}>
        <Stack spacing={1}>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Box sx={{ flex: '1 1 300px' }}>
              <FormTextField
                label="First Name"
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                disabled={!isEditing}
                required
              />
            </Box>
            <Box sx={{ flex: '1 1 300px' }}>
              <FormTextField
                label="Last Name"
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                disabled={!isEditing}
                required
              />
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Box sx={{ flex: '1 1 300px' }}>
              <FormTextField
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                disabled={!isEditing}
                required
              />
            </Box>
            <Box sx={{ flex: '1 1 300px' }}>
              <FormTextField
                label="Position"
                value={formData.position}
                onChange={(e) => handleChange('position', e.target.value)}
                disabled={!isEditing}
              />
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Box sx={{ flex: '1 1 300px' }}>
              <FormTextField
                label="Department"
                value={formData.department}
                onChange={(e) => handleChange('department', e.target.value)}
                disabled={!isEditing}
              />
            </Box>
            <Box sx={{ flex: '1 1 300px' }}>
              <FormDatePicker
                label="Hire Date"
                value={formData.hireDate ? formData.hireDate.split('T')[0] : null}
                onChange={(value) => handleChange('hireDate', value)}
                disabled={!isEditing}
                disableFuture
                helperText="Hire date must be in the past"
              />
            </Box>
          </Box>

          {/* Sensitive data - only visible to Manager or the employee themselves */}
          {canViewSensitiveData && (
            <>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ flex: '1 1 300px' }}>
                  <FormTextField
                    label="Phone"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    disabled={!isEditing}
                  />
                </Box>
                <Box sx={{ flex: '1 1 300px' }}>
                  <FormDatePicker
                    label="Date of Birth"
                    value={formData.dateOfBirth ? formData.dateOfBirth.split('T')[0] : null}
                    onChange={(value) => handleChange('dateOfBirth', value)}
                    disabled={!isEditing}
                    disableFuture
                    helperText="Date of birth must be in the past"
                  />
                </Box>
              </Box>

              <FormTextField
                label="Address"
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                disabled={!isEditing}
                multiline
                rows={2}
              />

              <Box sx={{ flex: '1 1 300px' }}>
                <FormTextField
                  label="Salary"
                  type="number"
                  value={formData.salary}
                  onChange={(e) => handleChange('salary', parseFloat(e.target.value))}
                  disabled={!isEditing}
                />
              </Box>
            </>
          )}
        </Stack>

        {isEditing && (
          <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
            <LoadingButton
              type="submit"
              variant="contained"
              loading={loading}
            >
              Save Changes
            </LoadingButton>
            <LoadingButton
              variant="outlined"
              onClick={() => {
                setIsEditing(false);
                loadEmployee();
              }}
            >
              Cancel
            </LoadingButton>
          </Box>
        )}
      </form>
    </PageCard>
  );
};

export default EmployeeProfile;
