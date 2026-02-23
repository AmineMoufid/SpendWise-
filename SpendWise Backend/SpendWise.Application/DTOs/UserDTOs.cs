using System;

namespace SpendWise.Application.DTOs
{
    public record UserRegisterDto(string Email, string Password);
    public record UserLoginDto(string Email, string Password);
    public record UserResponseDto(Guid Id, string Email);
}
