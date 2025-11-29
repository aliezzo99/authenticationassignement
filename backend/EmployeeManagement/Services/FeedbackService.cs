using EmployeeManagement.Data;
using EmployeeManagement.DTOs;
using EmployeeManagement.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.Services;

public class FeedbackService : IFeedbackService
{
    private readonly ApplicationDbContext _context;

    public FeedbackService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<FeedbackDto>> GetFeedbackForEmployeeAsync(int employeeId)
    {
        var feedbacks = await _context.Feedbacks
            .Include(f => f.FromUser)
            .Where(f => f.EmployeeId == employeeId)
            .OrderByDescending(f => f.CreatedAt)
            .ToListAsync();

        return feedbacks.Select(f => new FeedbackDto
        {
            Id = f.Id,
            EmployeeId = f.EmployeeId,
            FromUserId = f.FromUserId,
            FromUserName = f.FromUser.Username,
            Content = f.Content,
            CreatedAt = f.CreatedAt
        });
    }

    public async Task<FeedbackDto?> CreateFeedbackAsync(CreateFeedbackDto createDto, int fromUserId)
    {
        var employee = await _context.Employees.FindAsync(createDto.EmployeeId);
        if (employee == null)
            return null;

        var feedback = new Feedback
        {
            EmployeeId = createDto.EmployeeId,
            FromUserId = fromUserId,
            Content = createDto.Content,
            CreatedAt = DateTime.UtcNow
        };

        _context.Feedbacks.Add(feedback);
        await _context.SaveChangesAsync();

        var fromUser = await _context.Users.FindAsync(fromUserId);

        return new FeedbackDto
        {
            Id = feedback.Id,
            EmployeeId = feedback.EmployeeId,
            FromUserId = feedback.FromUserId,
            FromUserName = fromUser?.Username ?? "",
            Content = feedback.Content,
            CreatedAt = feedback.CreatedAt
        };
    }
}
