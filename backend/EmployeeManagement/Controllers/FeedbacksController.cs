using EmployeeManagement.DTOs;
using EmployeeManagement.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace EmployeeManagement.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class FeedbacksController : ControllerBase
{
    private readonly IFeedbackService _feedbackService;

    public FeedbacksController(IFeedbackService feedbackService)
    {
        _feedbackService = feedbackService;
    }

    [HttpGet("employee/{employeeId}")]
    public async Task<ActionResult<IEnumerable<FeedbackDto>>> GetFeedbackForEmployee(int employeeId)
    {
        var feedbacks = await _feedbackService.GetFeedbackForEmployeeAsync(employeeId);
        return Ok(feedbacks);
    }

    [HttpPost]
    public async Task<ActionResult<FeedbackDto>> CreateFeedback([FromBody] CreateFeedbackDto createDto)
    {
        var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "0");

        var feedback = await _feedbackService.CreateFeedbackAsync(createDto, userId);

        if (feedback == null)
            return BadRequest(new { message = "Employee not found" });

        return CreatedAtAction(nameof(GetFeedbackForEmployee), new { employeeId = feedback.EmployeeId }, feedback);
    }
}
