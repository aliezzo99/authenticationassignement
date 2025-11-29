using EmployeeManagement.DTOs;
using EmployeeManagement.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace EmployeeManagement.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AbsencesController : ControllerBase
{
    private readonly IAbsenceService _absenceService;

    public AbsencesController(IAbsenceService absenceService)
    {
        _absenceService = absenceService;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<AbsenceRequestDto>>> GetAbsenceRequests()
    {
        var userRole = User.FindFirst(ClaimTypes.Role)?.Value ?? "";
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
        var employeeIdClaim = User.FindFirst("EmployeeId")?.Value;
        int? employeeId = employeeIdClaim != null ? int.Parse(employeeIdClaim) : null;

        var requests = await _absenceService.GetAbsenceRequestsAsync(userRole, userId, employeeId);
        return Ok(requests);
    }

    [HttpPost]
    public async Task<ActionResult<AbsenceRequestDto>> CreateAbsenceRequest([FromBody] CreateAbsenceRequestDto createDto)
    {
        var employeeIdClaim = User.FindFirst("EmployeeId")?.Value;
        if (employeeIdClaim == null)
            return BadRequest(new { message = "Only employees can create absence requests" });

        int employeeId = int.Parse(employeeIdClaim);

        var request = await _absenceService.CreateAbsenceRequestAsync(createDto, employeeId);

        if (request == null)
            return BadRequest(new { message = "Failed to create absence request" });

        return CreatedAtAction(nameof(GetAbsenceRequests), new { id = request.Id }, request);
    }

    [HttpPut("{id}/status")]
    [Authorize(Roles = "Manager")]
    public async Task<ActionResult<AbsenceRequestDto>> UpdateAbsenceStatus(int id, [FromBody] UpdateAbsenceStatusDto updateDto)
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");
        var userRole = User.FindFirst(ClaimTypes.Role)?.Value ?? "";

        var request = await _absenceService.UpdateAbsenceStatusAsync(id, updateDto, userId, userRole);

        if (request == null)
            return NotFound();

        return Ok(request);
    }
}
