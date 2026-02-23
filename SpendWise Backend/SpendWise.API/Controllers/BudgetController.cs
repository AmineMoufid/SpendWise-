using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using SpendWise.Domain.Entities;
using SpendWise.Domain.Enums;
using SpendWise.Domain.Interfaces;
using SpendWise.Application.DTOs;

namespace SpendWise.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class BudgetController : ControllerBase
{
    private readonly IBudgetRepository _budgetRepository;

    public BudgetController(IBudgetRepository budgetRepository)
    {
        _budgetRepository = budgetRepository;
    }

    private Guid GetUserId()
    {
        var userIdClaim = User.FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrEmpty(userIdClaim))
            throw new UnauthorizedAccessException("Invalid token");

        return Guid.Parse(userIdClaim);
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var userId = GetUserId();
        var items = await _budgetRepository.GetUserBudgetItemsAsync(userId);
        return Ok(items);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateBudgetItemDto dto)
    {
        var userId = GetUserId();

        var item = new BudgetItem
        {
            Id = Guid.NewGuid(),
            Name = dto.Name,
            Amount = dto.Amount,
            Date = dto.Date,
            Type = dto.Type,
            UserId = userId
        };

        await _budgetRepository.AddAsync(item);

        return CreatedAtAction(nameof(GetAll), new { id = item.Id }, item);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] CreateBudgetItemDto dto)
    {
        var userId = GetUserId();
        var item = await _budgetRepository.GetByIdAsync(id, userId);

        if (item == null)
            return NotFound();

        item.Name = dto.Name;
        item.Amount = dto.Amount;
        item.Date = dto.Date;
        item.Type = dto.Type;

        await _budgetRepository.UpdateAsync(item);

        return Ok(item);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var userId = GetUserId();
        var item = await _budgetRepository.GetByIdAsync(id, userId);

        if (item == null)
            return NotFound();

        await _budgetRepository.DeleteAsync(item);

        return NoContent();
    }

    [HttpGet("dashboard")]
    public async Task<IActionResult> Dashboard()
    {
        var userId = GetUserId();
        var items = await _budgetRepository.GetUserBudgetItemsAsync(userId);

        var totalIncome = items
            .Where(i => i.Type == BudgetType.Income)
            .Sum(i => i.Amount);

        var totalExpense = items
            .Where(i => i.Type == BudgetType.Expense)
            .Sum(i => i.Amount);

        var balance = totalIncome - totalExpense;

        return Ok(new
        {
            TotalIncome = totalIncome,
            TotalExpense = totalExpense,
            Balance = balance
        });
    }
}
