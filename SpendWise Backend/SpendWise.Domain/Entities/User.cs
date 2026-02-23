using System;
using System.Collections.Generic;

namespace SpendWise.Domain.Entities
{
    public class User
    {
        public Guid Id { get; set; }
        public string Email { get; set; } = null!;
        public string PasswordHash { get; set; } = null!;

        // Navigation property for the user's budget items
        public ICollection<BudgetItem> BudgetItems { get; set; } = new List<BudgetItem>();
    }
}
