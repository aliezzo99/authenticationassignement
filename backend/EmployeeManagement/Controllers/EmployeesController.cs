using EmployeeManagement.DTOs;
using EmployeeManagement.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace EmployeeManagement.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class EmployeesController : ControllerBase
{
    private readonly IEmployeeService _employeeService;

    public EmployeesController(IEmployeeService employeeService)
    {
        _employeeService = employeeService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<EmployeeDto>>> GetAllEmployees()
    {
        var userRole = User.FindFirst(ClaimTypes.Role)?.Value ?? "";
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

        var employees = await _employeeService.GetAllEmployeesAsync(userRole, userId);
        return Ok(employees);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<EmployeeDto>> GetEmployee(int id)
    {
        var userRole = User.FindFirst(ClaimTypes.Role)?.Value ?? "";
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

        var employee = await _employeeService.GetEmployeeByIdAsync(id, userRole, userId);

        if (employee == null)
            return NotFound();

        return Ok(employee);
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<EmployeeDto>> UpdateEmployee(int id, [FromBody] UpdateEmployeeDto updateDto)
    {
        var userRole = User.FindFirst(ClaimTypes.Role)?.Value ?? "";
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

        var employee = await _employeeService.UpdateEmployeeAsync(id, updateDto, userRole, userId);

        if (employee == null)
            return Forbid();

        return Ok(employee);
    }
}
