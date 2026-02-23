using System;
using SpendWise.Domain.Enums; // <-- Add this line
namespace SpendWise.Domain.Entities
{
    public class BudgetItem
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = null!;
        public decimal Amount { get; set; }
        public DateTime Date { get; set; }

        public BudgetType Type { get; set; } // <-- now compiler knows what BudgetType is

        public Guid UserId { get; set; }
        public User User { get; set; } = null!;
    }
}
