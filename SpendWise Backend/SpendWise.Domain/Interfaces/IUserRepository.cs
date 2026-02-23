using SpendWise.Domain.Entities;

namespace SpendWise.Domain.Interfaces;

public interface IUserRepository
{
    Task AddAsync(User user);
    Task<User?> GetByEmailAsync(string email); // nullable
    Task<User?> GetByIdAsync(Guid id);         // nullable
}
