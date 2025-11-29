namespace EmployeeManagement.DTOs;

public class FeedbackDto
{
    public int Id { get; set; }
    public int EmployeeId { get; set; }
    public int FromUserId { get; set; }
    public string FromUserName { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}
