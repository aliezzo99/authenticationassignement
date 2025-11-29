using EmployeeManagement.DTOs;

namespace EmployeeManagement.Services;

public interface IAbsenceService
{
    Task<IEnumerable<AbsenceRequestDto>> GetAbsenceRequestsAsync(string userRole, int userId, int? employeeId);
    Task<AbsenceRequestDto?> CreateAbsenceRequestAsync(CreateAbsenceRequestDto createDto, int employeeId);
    Task<AbsenceRequestDto?> UpdateAbsenceStatusAsync(int id, UpdateAbsenceStatusDto updateDto, int approvedByUserId, string userRole);
}
