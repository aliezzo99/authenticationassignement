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
        var employees = await _context.Employees
            .Include(e => e.User)
            .ToListAsync();

        // Filter based on role visibility rules
        IEnumerable<Employee> visibleEmployees = userRole switch
        {
            "Manager" => employees, // Manager can see all profiles
            "CoWorker" => employees.Where(e => e.UserId == userId || e.User.Role == "Employee"), // CoWorker can see own + employees
            "Employee" => employees.Where(e => e.UserId == userId), // Employee can see only own profile
            _ => Enumerable.Empty<Employee>()
        };

        return visibleEmployees.Select(e => MapToDto(e, userRole, userId));
    }

    public async Task<EmployeeDto?> GetEmployeeByIdAsync(int id, string userRole, int userId)
    {
        var employee = await _context.Employees
            .Include(e => e.User)
            .FirstOrDefaultAsync(e => e.Id == id);

        if (employee == null)
            return null;

        // Check visibility permissions
        bool canView = userRole switch
        {
            "Manager" => true, // Manager can see all profiles
            "CoWorker" => employee.UserId == userId || employee.User.Role == "Employee", // CoWorker can see own + employees
            "Employee" => employee.UserId == userId, // Employee can see only own profile
            _ => false
        };

        if (!canView)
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

        // Validate dates are in the past
        var today = DateTime.UtcNow.Date;
        if (updateDto.HireDate.HasValue && updateDto.HireDate.Value.Date > today)
            throw new ArgumentException("Hire date must be in the past");

        if (updateDto.DateOfBirth.HasValue && updateDto.DateOfBirth.Value.Date > today)
            throw new ArgumentException("Date of birth must be in the past");

        // Update fields
        employee.FirstName = updateDto.FirstName;
        employee.LastName = updateDto.LastName;
        employee.Email = updateDto.Email;
        employee.Phone = updateDto.Phone;
        employee.Address = updateDto.Address;
        employee.Salary = updateDto.Salary;
        employee.Position = updateDto.Position;
        employee.Department = updateDto.Department;
        employee.HireDate = updateDto.HireDate.HasValue
            ? DateTime.SpecifyKind(updateDto.HireDate.Value, DateTimeKind.Utc)
            : null;
        employee.DateOfBirth = updateDto.DateOfBirth.HasValue
            ? DateTime.SpecifyKind(updateDto.DateOfBirth.Value, DateTimeKind.Utc)
            : null;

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
