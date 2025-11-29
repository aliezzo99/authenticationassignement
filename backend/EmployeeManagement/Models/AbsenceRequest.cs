using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EmployeeManagement.Models;

public class AbsenceRequest
{
    [Key]
    public int Id { get; set; }

    [Required]
    public int EmployeeId { get; set; }

    [ForeignKey("EmployeeId")]
    public Employee Employee { get; set; } = null!;

    [Required]
    public DateTime StartDate { get; set; }

    [Required]
    public DateTime EndDate { get; set; }

    [Required]
    [StringLength(1000)]
    public string Reason { get; set; } = string.Empty;

    [Required]
    [StringLength(20)]
    public string Status { get; set; } = "Pending"; // Pending, Approved, Rejected

    [Required]
    public DateTime RequestedAt { get; set; } = DateTime.UtcNow;

    public int? ApprovedByUserId { get; set; }

    [ForeignKey("ApprovedByUserId")]
    public User? ApprovedByUser { get; set; }

    public DateTime? ApprovedAt { get; set; }
}
