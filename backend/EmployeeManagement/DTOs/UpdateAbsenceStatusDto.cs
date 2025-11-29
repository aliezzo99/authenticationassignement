using System.ComponentModel.DataAnnotations;

namespace EmployeeManagement.DTOs;

public class UpdateAbsenceStatusDto
{
    [Required]
    [RegularExpression("^(Approved|Rejected)$", ErrorMessage = "Status must be either 'Approved' or 'Rejected'")]
    public string Status { get; set; } = string.Empty;
}
