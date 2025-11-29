using EmployeeManagement.DTOs;

namespace EmployeeManagement.Services;

public interface IAuthService
{
    Task<LoginResponseDto?> LoginAsync(LoginRequestDto request);
}
