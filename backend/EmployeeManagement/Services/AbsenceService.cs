using EmployeeManagement.Data;
using EmployeeManagement.DTOs;
using EmployeeManagement.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagement.Services;

public class AbsenceService : IAbsenceService
{
    private readonly ApplicationDbContext _context;

    public AbsenceService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<AbsenceRequestDto>> GetAbsenceRequestsAsync(string userRole, int userId, int? employeeId)
    {
        IQueryable<AbsenceRequest> query = _context.AbsenceRequests
            .Include(ar => ar.Employee)
            .Include(ar => ar.ApprovedByUser);

        // Managers can see all requests, employees only see their own
        if (userRole != "Manager" && employeeId.HasValue)
        {
            query = query.Where(ar => ar.EmployeeId == employeeId.Value);
        }

        var requests = await query
            .OrderByDescending(ar => ar.RequestedAt)
            .ToListAsync();

        return requests.Select(ar => new AbsenceRequestDto
        {
            Id = ar.Id,
            EmployeeId = ar.EmployeeId,
            EmployeeName = $"{ar.Employee.FirstName} {ar.Employee.LastName}",
            StartDate = ar.StartDate,
            EndDate = ar.EndDate,
            Reason = ar.Reason,
            Status = ar.Status,
            RequestedAt = ar.RequestedAt,
            ApprovedByUserId = ar.ApprovedByUserId,
            ApprovedByUserName = ar.ApprovedByUser?.Username,
            ApprovedAt = ar.ApprovedAt
        });
    }

    public async Task<AbsenceRequestDto?> CreateAbsenceRequestAsync(CreateAbsenceRequestDto createDto, int employeeId)
    {
        var employee = await _context.Employees.FindAsync(employeeId);
        if (employee == null)
            return null;

        // Validate dates are not in the past
        var today = DateTime.UtcNow.Date;
        if (createDto.StartDate.Date < today)
            throw new ArgumentException("Start date must be today or in the future");

        if (createDto.EndDate.Date < today)
            throw new ArgumentException("End date must be today or in the future");

        if (createDto.EndDate.Date < createDto.StartDate.Date)
            throw new ArgumentException("End date must be after or equal to start date");

        var absenceRequest = new AbsenceRequest
        {
            EmployeeId = employeeId,
            StartDate = DateTime.SpecifyKind(createDto.StartDate, DateTimeKind.Utc),
            EndDate = DateTime.SpecifyKind(createDto.EndDate, DateTimeKind.Utc),
            Reason = createDto.Reason,
            Status = "Pending",
            RequestedAt = DateTime.UtcNow
        };

        _context.AbsenceRequests.Add(absenceRequest);
        await _context.SaveChangesAsync();

        return new AbsenceRequestDto
        {
            Id = absenceRequest.Id,
            EmployeeId = absenceRequest.EmployeeId,
            EmployeeName = $"{employee.FirstName} {employee.LastName}",
            StartDate = absenceRequest.StartDate,
            EndDate = absenceRequest.EndDate,
            Reason = absenceRequest.Reason,
            Status = absenceRequest.Status,
            RequestedAt = absenceRequest.RequestedAt
        };
    }

    public async Task<AbsenceRequestDto?> UpdateAbsenceStatusAsync(int id, UpdateAbsenceStatusDto updateDto, int approvedByUserId, string userRole)
    {
        if (userRole != "Manager")
            return null;

        var absenceRequest = await _context.AbsenceRequests
            .Include(ar => ar.Employee)
            .Include(ar => ar.ApprovedByUser)
            .FirstOrDefaultAsync(ar => ar.Id == id);

        if (absenceRequest == null)
            return null;

        absenceRequest.Status = updateDto.Status;
        absenceRequest.ApprovedByUserId = approvedByUserId;
        absenceRequest.ApprovedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        return new AbsenceRequestDto
        {
            Id = absenceRequest.Id,
            EmployeeId = absenceRequest.EmployeeId,
            EmployeeName = $"{absenceRequest.Employee.FirstName} {absenceRequest.Employee.LastName}",
            StartDate = absenceRequest.StartDate,
            EndDate = absenceRequest.EndDate,
            Reason = absenceRequest.Reason,
            Status = absenceRequest.Status,
            RequestedAt = absenceRequest.RequestedAt,
            ApprovedByUserId = absenceRequest.ApprovedByUserId,
            ApprovedByUserName = absenceRequest.ApprovedByUser?.Username,
            ApprovedAt = absenceRequest.ApprovedAt
        };
    }
}
