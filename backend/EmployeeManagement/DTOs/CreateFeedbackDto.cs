using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.DTOs;

public class CreateFeedbackDto
{
    [Required]
    public int EmployeeId { get; set; }

    [Required]
    [StringLength(2000)]
    public string Content { get; set; } = string.Empty;
}
