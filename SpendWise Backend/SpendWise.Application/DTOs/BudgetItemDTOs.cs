using System;
using SpendWise.Domain.Enums;

namespace SpendWise.Application.DTOs
{
    public record BudgetItemDto(Guid Id, string Name, decimal Amount, DateTime Date, BudgetType Type);
    public record CreateBudgetItemDto(string Name, decimal Amount, DateTime Date, BudgetType Type);
}
