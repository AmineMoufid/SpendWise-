using SpendWise.Application.DTOs;
using System.Threading.Tasks;

namespace SpendWise.Application.Interfaces;

public interface IAuthService
{
    Task<string> RegisterAsync(UserRegisterDto dto);
    Task<string> LoginAsync(UserLoginDto dto);
}
