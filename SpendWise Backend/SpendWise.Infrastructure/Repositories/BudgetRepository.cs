using Microsoft.EntityFrameworkCore;
using SpendWise.Domain.Entities;
using SpendWise.Domain.Interfaces;
using SpendWise.Infrastructure.Data;

namespace SpendWise.Infrastructure.Repositories;

public class BudgetRepository : IBudgetRepository
{
    private readonly AppDbContext _context;

    public BudgetRepository(AppDbContext context) => _context = context;

    public async Task AddAsync(BudgetItem item)
    {
        await _context.BudgetItems.AddAsync(item);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(BudgetItem item)
    {
        if (item == null) throw new ArgumentNullException(nameof(item));

        _context.BudgetItems.Remove(item);
        await _context.SaveChangesAsync();
    }

    public async Task<BudgetItem?> GetByIdAsync(Guid id, Guid userId)
    {
        return await _context.BudgetItems
            .AsNoTracking()
            .FirstOrDefaultAsync(b => b.Id == id && b.UserId == userId);
    }

    public async Task<List<BudgetItem>> GetUserBudgetItemsAsync(Guid userId)
    {
        return await _context.BudgetItems
            .Where(b => b.UserId == userId)
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task UpdateAsync(BudgetItem item)
    {
        if (item == null) throw new ArgumentNullException(nameof(item));

        _context.BudgetItems.Update(item);
        await _context.SaveChangesAsync();
    }
}
