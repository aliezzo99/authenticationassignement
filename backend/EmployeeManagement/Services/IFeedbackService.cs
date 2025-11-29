using EmployeeManagement.DTOs;

namespace EmployeeManagement.Services;

public interface IFeedbackService
{
    Task<IEnumerable<FeedbackDto>> GetFeedbackForEmployeeAsync(int employeeId);
    Task<FeedbackDto?> CreateFeedbackAsync(CreateFeedbackDto createDto, int fromUserId);
}
