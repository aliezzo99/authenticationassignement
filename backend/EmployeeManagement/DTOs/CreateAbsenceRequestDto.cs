using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.DTOs;

public class CreateAbsenceRequestDto
{
    [Required]
    public DateTime StartDate { get; set; }

    [Required]
    public DateTime EndDate { get; set; }

    [Required]
    [StringLength(1000)]
    public string Reason { get; set; } = string.Empty;
}
