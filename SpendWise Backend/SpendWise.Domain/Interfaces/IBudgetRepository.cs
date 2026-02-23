using SpendWise.Domain.Entities;

namespace SpendWise.Domain.Interfaces;

public interface IBudgetRepository
{
    Task AddAsync(BudgetItem item);
    Task UpdateAsync(BudgetItem item);
    Task DeleteAsync(BudgetItem item);
    Task<BudgetItem?> GetByIdAsync(Guid id, Guid userId); // nullable
    Task<List<BudgetItem>> GetUserBudgetItemsAsync(Guid userId);
}
