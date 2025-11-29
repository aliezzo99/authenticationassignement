using EmployeeManagement.DTOs;

namespace EmployeeManagement.Services;

public interface IEmployeeService
{
    Task<IEnumerable<EmployeeDto>> GetAllEmployeesAsync(string userRole, int userId);
    Task<EmployeeDto?> GetEmployeeByIdAsync(int id, string userRole, int userId);
    Task<EmployeeDto?> UpdateEmployeeAsync(int id, UpdateEmployeeDto updateDto, string userRole, int userId);
}
