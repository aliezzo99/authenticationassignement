using EmployeeManagement.Data;
using EmployeeManagement.DTOs;
using EmployeeManagement.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.Services;

public class EmployeeService : IEmployeeService
{
    private readonly ApplicationDbContext _context;

    public EmployeeService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<EmployeeDto>> GetAllEmployeesAsync(string userRole, int userId)
    {
        var employees = await _context.Employees.ToListAsync();
        return employees.Select(e => MapToDto(e, userRole, userId));
    }

    public async Task<EmployeeDto?> GetEmployeeByIdAsync(int id, string userRole, int userId)
    {
        var employee = await _context.Employees.FindAsync(id);
        if (employee == null)
            return null;

        return MapToDto(employee, userRole, userId);
    }

    public async Task<EmployeeDto?> UpdateEmployeeAsync(int id, UpdateEmployeeDto updateDto, string userRole, int userId)
    {
        var employee = await _context.Employees.FindAsync(id);
        if (employee == null)
            return null;

        // Check permissions: Only Manager or the employee themselves can update
        if (userRole != "Manager" && employee.UserId != userId)
            return null;

        // Update fields
        employee.FirstName = updateDto.FirstName;
        employee.LastName = updateDto.LastName;
        employee.Email = updateDto.Email;
        employee.Phone = updateDto.Phone;
        employee.Address = updateDto.Address;
        employee.Salary = updateDto.Salary;
        employee.Position = updateDto.Position;
        employee.Department = updateDto.Department;
        employee.HireDate = updateDto.HireDate;
        employee.DateOfBirth = updateDto.DateOfBirth;

        await _context.SaveChangesAsync();

        return MapToDto(employee, userRole, userId);
    }

    private EmployeeDto MapToDto(Employee employee, string userRole, int userId)
    {
        var dto = new EmployeeDto
        {
            Id = employee.Id,
            UserId = employee.UserId,
            FirstName = employee.FirstName,
            LastName = employee.LastName,
            Email = employee.Email,
            Position = employee.Position,
            Department = employee.Department,
            HireDate = employee.HireDate
        };

        // Show sensitive data only to Managers and the employee themselves
        if (userRole == "Manager" || employee.UserId == userId)
        {
            dto.Phone = employee.Phone;
            dto.Address = employee.Address;
            dto.Salary = employee.Salary;
            dto.DateOfBirth = employee.DateOfBirth;
        }

        return dto;
    }
}
