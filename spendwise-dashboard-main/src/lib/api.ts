// lib/api.ts

const API_BASE = "http://70.156.184.10/api";


async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem("spendwise_token");
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const errorText = await res.text().catch(() => "Unknown error");
    throw new Error(errorText || `HTTP ${res.status}`);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

// Auth
export const authApi = {
  register: (email: string, password: string) =>
    request<{ token: string }>("/auth/register", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  login: (email: string, password: string) =>
    request<{ token: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  // OAuth endpoints - these will redirect, so we don't use request()
  getGoogleAuthUrl: () => `${API_BASE}/auth/signin-google`,
  getGitHubAuthUrl: () => `${API_BASE}/auth/signin-github`,
  // Handle OAuth callback - this will be called from the redirected page
  handleOAuthCallback: (token: string) => {
    localStorage.setItem("spendwise_token", token);
    return token;
  },
};

// Budget interfaces
export interface BudgetItem {
  id: string;
  name: string;
  amount: number;
  date: string;
  type: "Income" | "Expense";
  userId: string;
}

export interface DashboardSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

export interface CreateBudgetItemDto {
  name: string;
  amount: number;
  date: string;
  type: number; // 0 for Income, 1 for Expense
}

export const budgetApi = {
  getAll: () => request<BudgetItem[]>("/budget"),
  create: (data: CreateBudgetItemDto) =>
    request<BudgetItem>("/budget", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: CreateBudgetItemDto) =>
    request<BudgetItem>(`/budget/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  delete: (id: string) =>
    request<void>(`/budget/${id}`, { method: "DELETE" }),
  dashboard: () => request<DashboardSummary>("/budget/dashboard"),
};