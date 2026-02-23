// pages/Dashboard.tsx
import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Plus,
  Pencil,
  Trash2,
  X,
  LogOut,
  ChevronDown,
  ChevronUp,
  PieChart,
  BarChart3,
  AlertCircle,
  CheckCircle,
  AlertTriangle,
  Bell,
  Calendar,
  Award,
  CalendarDays,
  Activity,
  TrendingUp as TrendingUpIcon,
  DollarSign,
  Percent,
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  budgetApi,
  type BudgetItem,
  type DashboardSummary,
  type CreateBudgetItemDto,
} from "@/lib/api";
import { toast } from "sonner";
import { format, parseISO, subMonths, subYears, eachMonthOfInterval, startOfYear, endOfYear } from "date-fns";
import Navbar from "@/components/Navbar";

// Chart components
import {
  PieChart as RePieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ComposedChart,
  Scatter,
} from 'recharts';

function formatCurrency(n: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}

function formatCompactCurrency(n: number) {
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}K`;
  return `$${n}`;
}

// Helper function to convert API type to display type
function mapApiTypeToDisplayType(type: number | string): "Income" | "Expense" {
  if (typeof type === 'number') {
    return type === 0 ? "Income" : "Expense";
  }
  return type as "Income" | "Expense";
}

// Group items by year and month
function groupItemsByYearAndMonth(items: BudgetItem[]) {
  const years: { [key: string]: { [key: string]: BudgetItem[] } } = {};
  
  items.forEach(item => {
    const date = parseISO(item.date);
    const yearKey = format(date, "yyyy");
    const monthKey = format(date, "yyyy-MM");
    
    if (!years[yearKey]) {
      years[yearKey] = {};
    }
    if (!years[yearKey][monthKey]) {
      years[yearKey][monthKey] = [];
    }
    years[yearKey][monthKey].push(item);
  });
  
  return Object.entries(years)
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([year, months]) => ({
      year,
      months: Object.entries(months)
        .sort((a, b) => b[0].localeCompare(a[0]))
        .map(([monthKey, items]) => {
          const totalIncome = items
            .filter(i => mapApiTypeToDisplayType(i.type) === "Income")
            .reduce((sum, i) => sum + i.amount, 0);
          const totalExpense = items
            .filter(i => mapApiTypeToDisplayType(i.type) === "Expense")
            .reduce((sum, i) => sum + i.amount, 0);
          
          return {
            monthKey,
            monthName: format(parseISO(items[0].date), "MMMM"),
            items: items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
            totalIncome,
            totalExpense,
            balance: totalIncome - totalExpense,
          };
        }),
      totalIncome: Object.values(months).flat().reduce((sum, item) => 
        sum + (mapApiTypeToDisplayType(item.type) === "Income" ? item.amount : 0), 0
      ),
      totalExpense: Object.values(months).flat().reduce((sum, item) => 
        sum + (mapApiTypeToDisplayType(item.type) === "Expense" ? item.amount : 0), 0
      ),
    }));
}

// Alert types
interface Alert {
  id: string;
  type: 'success' | 'warning' | 'info' | 'error';
  title: string;
  message: string;
  date: Date;
  read: boolean;
}

// Chart theme colors
const CHART_COLORS = {
  income: '#10b981',
  expense: '#ef4444',
  balance: '#3b82f6',
  savings: '#8b5cf6',
  gradient: {
    income: ['#10b981', '#34d399'],
    expense: ['#ef4444', '#f87171'],
    balance: ['#3b82f6', '#60a5fa'],
    savings: ['#8b5cf6', '#a78bfa'],
  },
  pie: ['#10b981', '#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899'],
};

// Custom tooltip component
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700">
        <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-gray-600 dark:text-gray-400">{entry.name}:</span>
            <span className="font-medium text-gray-900 dark:text-white">
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// Custom legend component
const CustomLegend = ({ payload }: any) => {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
      {payload.map((entry: any, index: number) => (
        <div key={index} className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-sm text-gray-600 dark:text-gray-400">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [items, setItems] = useState<BudgetItem[]>([]);
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<BudgetItem | null>(null);
  const [expandedYears, setExpandedYears] = useState<Set<string>>(new Set());
  const [expandedMonths, setExpandedMonths] = useState<Set<string>>(new Set());
  const [showAlerts, setShowAlerts] = useState(false);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [chartView, setChartView] = useState<'pie' | 'bar' | 'line' | 'area' | 'radial' | 'composed'>('area');
  const [timeRange, setTimeRange] = useState<'3m' | '6m' | '1y' | 'all'>('6m');

  // Form states
  const [formName, setFormName] = useState("");
  const [formAmount, setFormAmount] = useState("");
  const [formDate, setFormDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [formType, setFormType] = useState<"Income" | "Expense">("Income");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    fetchData();
  }, [isAuthenticated, navigate]);

  // Generate alerts based on data
  useEffect(() => {
    if (items.length > 0 && summary) {
      generateAlerts();
    }
  }, [items, summary]);

  const generateAlerts = () => {
    const newAlerts: Alert[] = [];
    const now = new Date();
    const currentMonth = format(now, "yyyy-MM");
    const lastMonth = format(subMonths(now, 1), "yyyy-MM");

    const currentMonthItems = items.filter(item => 
      format(parseISO(item.date), "yyyy-MM") === currentMonth
    );
    
    const lastMonthItems = items.filter(item => 
      format(parseISO(item.date), "yyyy-MM") === lastMonth
    );

    const currentMonthIncome = currentMonthItems
      .filter(i => mapApiTypeToDisplayType(i.type) === "Income")
      .reduce((sum, i) => sum + i.amount, 0);
    
    const currentMonthExpense = currentMonthItems
      .filter(i => mapApiTypeToDisplayType(i.type) === "Expense")
      .reduce((sum, i) => sum + i.amount, 0);

    const lastMonthIncome = lastMonthItems
      .filter(i => mapApiTypeToDisplayType(i.type) === "Income")
      .reduce((sum, i) => sum + i.amount, 0);
    
    const lastMonthExpense = lastMonthItems
      .filter(i => mapApiTypeToDisplayType(i.type) === "Expense")
      .reduce((sum, i) => sum + i.amount, 0);

    if (currentMonthExpense > lastMonthExpense * 1.2 && lastMonthExpense > 0) {
      newAlerts.push({
        id: 'high-spending-' + Date.now(),
        type: 'warning',
        title: '⚠️ Higher Spending This Month',
        message: `Your expenses are ${Math.round((currentMonthExpense / lastMonthExpense - 1) * 100)}% higher than last month.`,
        date: now,
        read: false,
      });
    }

    if (currentMonthIncome < lastMonthIncome * 0.8 && lastMonthIncome > 0) {
      newAlerts.push({
        id: 'low-income-' + Date.now(),
        type: 'error',
        title: '📉 Income Decrease',
        message: `Your income is ${Math.round((1 - currentMonthIncome / lastMonthIncome) * 100)}% lower than last month.`,
        date: now,
        read: false,
      });
    }

    if (summary && summary.balance < 0) {
      newAlerts.push({
        id: 'negative-balance-' + Date.now(),
        type: 'error',
        title: '⚠️ Negative Balance',
        message: `Your balance is negative (${formatCurrency(summary.balance)}). Consider reducing expenses.`,
        date: now,
        read: false,
      });
    }

    if (summary && summary.balance > 1000) {
      newAlerts.push({
        id: 'good-savings-' + Date.now(),
        type: 'success',
        title: '🎉 Great Savings!',
        message: `You have ${formatCurrency(summary.balance)} in savings. Keep up the good work!`,
        date: now,
        read: false,
      });
    }

    // Calculate savings rate
    if (currentMonthIncome > 0) {
      const savingsRate = ((currentMonthIncome - currentMonthExpense) / currentMonthIncome) * 100;
      if (savingsRate > 20) {
        newAlerts.push({
          id: 'good-savings-rate-' + Date.now(),
          type: 'success',
          title: '💰 Excellent Savings Rate!',
          message: `You're saving ${Math.round(savingsRate)}% of your income. Keep it up!`,
          date: now,
          read: false,
        });
      } else if (savingsRate < 0) {
        newAlerts.push({
          id: 'negative-savings-rate-' + Date.now(),
          type: 'error',
          title: '⚠️ Negative Savings Rate',
          message: `You're spending more than you earn. Review your expenses.`,
          date: now,
          read: false,
        });
      }
    }

    setAlerts(newAlerts);
  };

  const markAlertAsRead = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, read: true } : alert
    ));
  };

  const clearAllAlerts = () => {
    setAlerts([]);
    toast.success("All alerts cleared");
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const [itemsData, dashData] = await Promise.all([
        budgetApi.getAll(),
        budgetApi.dashboard(),
      ]);
      
      const mappedItems = itemsData.map(item => ({
        ...item,
        type: mapApiTypeToDisplayType(item.type)
      }));
      
      setItems(mappedItems);
      setSummary(dashData);
      
      const currentYear = format(new Date(), "yyyy");
      const currentMonth = format(new Date(), "yyyy-MM");
      setExpandedYears(new Set([currentYear]));
      setExpandedMonths(new Set([currentMonth]));
    } catch (error) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  const yearlyGroups = useMemo(() => groupItemsByYearAndMonth(items), [items]);

  // Prepare enhanced chart data
  const chartData = useMemo(() => {
    const now = new Date();
    let months: Date[];
    
    switch (timeRange) {
      case '3m':
        months = Array.from({ length: 3 }, (_, i) => subMonths(now, 2 - i));
        break;
      case '6m':
        months = Array.from({ length: 6 }, (_, i) => subMonths(now, 5 - i));
        break;
      case '1y':
        months = Array.from({ length: 12 }, (_, i) => subMonths(now, 11 - i));
        break;
      case 'all':
        if (items.length === 0) return [];
        const oldestDate = new Date(Math.min(...items.map(i => parseISO(i.date).getTime())));
        const newestDate = new Date(Math.max(...items.map(i => parseISO(i.date).getTime())));
        months = eachMonthOfInterval({
          start: startOfYear(oldestDate),
          end: endOfYear(newestDate)
        });
        break;
    }

    return months.map(date => {
      const monthKey = format(date, "yyyy-MM");
      const monthName = format(date, "MMM yyyy");
      
      const monthItems = items.filter(item => 
        format(parseISO(item.date), "yyyy-MM") === monthKey
      );
      
      const income = monthItems
        .filter(i => mapApiTypeToDisplayType(i.type) === "Income")
        .reduce((sum, i) => sum + i.amount, 0);
      
      const expense = monthItems
        .filter(i => mapApiTypeToDisplayType(i.type) === "Expense")
        .reduce((sum, i) => sum + i.amount, 0);
      
      const savings = income - expense;
      const savingsRate = income > 0 ? (savings / income) * 100 : 0;
      
      return {
        name: monthName,
        monthKey,
        income,
        expense,
        savings,
        savingsRate,
        balance: income - expense,
        incomeDisplay: formatCompactCurrency(income),
        expenseDisplay: formatCompactCurrency(expense),
        savingsDisplay: formatCompactCurrency(savings),
      };
    });
  }, [items, timeRange]);

  // Pie chart data with categories
  const pieData = useMemo(() => {
    const currentMonth = format(new Date(), "yyyy-MM");
    const currentItems = items.filter(item => 
      format(parseISO(item.date), "yyyy-MM") === currentMonth
    );
    
    const income = currentItems
      .filter(i => mapApiTypeToDisplayType(i.type) === "Income")
      .reduce((sum, i) => sum + i.amount, 0);
    
    const expense = currentItems
      .filter(i => mapApiTypeToDisplayType(i.type) === "Expense")
      .reduce((sum, i) => sum + i.amount, 0);
    
    const savings = income - expense;
    
    return [
      { name: 'Income', value: income, color: CHART_COLORS.income },
      { name: 'Expenses', value: expense, color: CHART_COLORS.expense },
      { name: 'Savings', value: savings > 0 ? savings : 0, color: CHART_COLORS.savings },
    ].filter(item => item.value > 0);
  }, [items]);

  // Category breakdown for expenses
  const categoryData = useMemo(() => {
    const currentMonth = format(new Date(), "yyyy-MM");
    const currentExpenses = items.filter(item => 
      format(parseISO(item.date), "yyyy-MM") === currentMonth &&
      mapApiTypeToDisplayType(item.type) === "Expense"
    );
    
    const categories: { [key: string]: number } = {};
    currentExpenses.forEach(expense => {
      categories[expense.name] = (categories[expense.name] || 0) + expense.amount;
    });
    
    return Object.entries(categories)
      .map(([name, amount]) => ({ name, amount }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  }, [items]);

  const toggleYear = (year: string) => {
    setExpandedYears(prev => {
      const newSet = new Set(prev);
      if (newSet.has(year)) {
        newSet.delete(year);
        const monthsToRemove = Array.from(expandedMonths).filter(m => m.startsWith(year));
        setExpandedMonths(prevMonths => {
          const newMonths = new Set(prevMonths);
          monthsToRemove.forEach(m => newMonths.delete(m));
          return newMonths;
        });
      } else {
        newSet.add(year);
      }
      return newSet;
    });
  };

  const toggleMonth = (monthKey: string) => {
    setExpandedMonths(prev => {
      const newSet = new Set(prev);
      if (newSet.has(monthKey)) {
        newSet.delete(monthKey);
      } else {
        newSet.add(monthKey);
      }
      return newSet;
    });
  };

  const openCreate = () => {
    setEditingItem(null);
    setFormName("");
    setFormAmount("");
    setFormDate(format(new Date(), "yyyy-MM-dd"));
    setFormType("Income");
    setShowForm(true);
  };

  const openEdit = (item: BudgetItem) => {
    setEditingItem(item);
    setFormName(item.name);
    setFormAmount(item.amount.toString());
    setFormDate(item.date.split("T")[0]);
    setFormType(mapApiTypeToDisplayType(item.type));
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formName.trim()) {
      toast.error("Please enter a name");
      return;
    }
    
    const amount = parseFloat(formAmount);
    if (isNaN(amount) || amount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
    
    if (!formDate) {
      toast.error("Please select a date");
      return;
    }

    const dto: CreateBudgetItemDto = {
      name: formName.trim(),
      amount: amount,
      date: new Date(formDate).toISOString(),
      type: formType === "Income" ? 0 : 1,
    };

    setSubmitting(true);
    try {
      if (editingItem) {
        await budgetApi.update(editingItem.id, dto);
        toast.success("Item updated!");
      } else {
        await budgetApi.create(dto);
        toast.success("Item added!");
      }
      setShowForm(false);
      await fetchData();
    } catch (error) {
      toast.error("Failed to save item");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this transaction?")) {
      return;
    }
    
    try {
      await budgetApi.delete(id);
      toast.success("Item deleted");
      await fetchData();
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const summaryCards = summary
    ? [
        { 
          label: "Money In", 
          value: summary.totalIncome, 
          icon: TrendingUp, 
          color: "text-green-600 dark:text-green-400",
          bgColor: "bg-green-100 dark:bg-green-900/30",
        },
        { 
          label: "Money Out", 
          value: summary.totalExpense, 
          icon: TrendingDown, 
          color: "text-red-600 dark:text-red-400",
          bgColor: "bg-red-100 dark:bg-red-900/30",
        },
        { 
          label: "What's Left", 
          value: summary.balance, 
          icon: Wallet, 
          color: summary.balance >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400",
          bgColor: summary.balance >= 0 ? "bg-green-100 dark:bg-green-900/30" : "bg-red-100 dark:bg-red-900/30",
        },
      ]
    : [];

  const unreadAlertsCount = alerts.filter(a => !a.read).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center">
              <span className="text-white font-bold">S</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
              Dashboard
            </h1>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Alerts Button */}
            <div className="relative">
              <button
                onClick={() => setShowAlerts(!showAlerts)}
                className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <Bell className="h-5 w-5" />
                {unreadAlertsCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                    {unreadAlertsCount}
                  </span>
                )}
              </button>

              {/* Alerts Dropdown */}
              <AnimatePresence>
                {showAlerts && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50"
                  >
                    <div className="p-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white flex items-center justify-between">
                      <h3 className="font-semibold">Financial Insights</h3>
                      {alerts.length > 0 && (
                        <button
                          onClick={clearAllAlerts}
                          className="text-xs bg-white/20 px-2 py-1 rounded hover:bg-white/30 transition-colors"
                        >
                          Clear all
                        </button>
                      )}
                    </div>
                    
                    <div className="max-h-96 overflow-y-auto">
                      {alerts.length === 0 ? (
                        <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                          <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                          <p>No alerts</p>
                          <p className="text-xs">All good!</p>
                        </div>
                      ) : (
                        alerts.map((alert) => (
                          <div
                            key={alert.id}
                            className={`p-3 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer ${
                              !alert.read ? 'bg-blue-50 dark:bg-blue-900/10' : ''
                            }`}
                            onClick={() => markAlertAsRead(alert.id)}
                          >
                            <div className="flex items-start gap-2">
                              {alert.type === 'success' && <CheckCircle className="h-4 w-4 text-green-500 mt-0.5" />}
                              {alert.type === 'warning' && <AlertTriangle className="h-4 w-4 text-yellow-500 mt-0.5" />}
                              {alert.type === 'error' && <AlertCircle className="h-4 w-4 text-red-500 mt-0.5" />}
                              {alert.type === 'info' && <AlertCircle className="h-4 w-4 text-blue-500 mt-0.5" />}
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">
                                  {alert.title}
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                  {alert.message}
                                </p>
                                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                  {format(alert.date, "h:mm a")}
                                </p>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <ThemeToggle />
            
            <button
              onClick={handleLogout}
              className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Summary Cards with Icons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {loading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm animate-pulse">
                <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
                <div className="h-8 w-28 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
            ))
          ) : (
            summaryCards.map((card) => (
              <motion.div
                key={card.label}
                whileHover={{ scale: 1.02, y: -2 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{card.label}</span>
                  <div className={`p-2 rounded-xl ${card.bgColor}`}>
                    <card.icon className={`h-5 w-5 ${card.color}`} />
                  </div>
                </div>
                <p className={`text-3xl font-bold ${card.color}`}>
                  {formatCurrency(card.value)}
                </p>
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-500">
                  Lifetime total
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* Charts Section */}
        {!loading && items.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 mb-8 border border-gray-100 dark:border-gray-700"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Activity className="h-5 w-5 text-blue-500" />
                  Financial Analytics
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Visual insights into your spending patterns
                </p>
              </div>
              
              <div className="flex flex-wrap items-center gap-2">
                {/* Time Range Selector */}
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value as any)}
                  className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="3m">Last 3 months</option>
                  <option value="6m">Last 6 months</option>
                  <option value="1y">Last year</option>
                  <option value="all">All time</option>
                </select>

                {/* Chart Type Selector */}
                <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  <button
                    onClick={() => setChartView('area')}
                    className={`p-2 rounded-lg transition-all ${
                      chartView === 'area' 
                        ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm' 
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                    title="Area Chart"
                  >
                    <Activity className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setChartView('line')}
                    className={`p-2 rounded-lg transition-all ${
                      chartView === 'line' 
                        ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm' 
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                    title="Line Chart"
                  >
                    <TrendingUpIcon className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setChartView('bar')}
                    className={`p-2 rounded-lg transition-all ${
                      chartView === 'bar' 
                        ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm' 
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                    title="Bar Chart"
                  >
                    <BarChart3 className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setChartView('pie')}
                    className={`p-2 rounded-lg transition-all ${
                      chartView === 'pie' 
                        ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm' 
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                    title="Pie Chart"
                  >
                    <PieChart className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setChartView('radial')}
                    className={`p-2 rounded-lg transition-all ${
                      chartView === 'radial' 
                        ? 'bg-white dark:bg-gray-600 text-blue-600 dark:text-blue-400 shadow-sm' 
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                    title="Radial Chart"
                  >
                    <Percent className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Charts Grid */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Chart - Takes 2/3 of space */}
              <div className="lg:col-span-2 h-80">
                <ResponsiveContainer width="100%" height="100%">
                  {chartView === 'area' ? (
                    <AreaChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={CHART_COLORS.gradient.income[0]} stopOpacity={0.8}/>
                          <stop offset="95%" stopColor={CHART_COLORS.gradient.income[1]} stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={CHART_COLORS.gradient.expense[0]} stopOpacity={0.8}/>
                          <stop offset="95%" stopColor={CHART_COLORS.gradient.expense[1]} stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="savingsGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={CHART_COLORS.gradient.savings[0]} stopOpacity={0.8}/>
                          <stop offset="95%" stopColor={CHART_COLORS.gradient.savings[1]} stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                      <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} />
                      <YAxis stroke="#6b7280" tickFormatter={(value) => formatCompactCurrency(value)} tick={{ fill: '#6b7280', fontSize: 12 }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend content={<CustomLegend />} />
                      <Area type="monotone" dataKey="income" stroke={CHART_COLORS.income} fill="url(#incomeGradient)" strokeWidth={2} name="Income" />
                      <Area type="monotone" dataKey="expense" stroke={CHART_COLORS.expense} fill="url(#expenseGradient)" strokeWidth={2} name="Expenses" />
                      <Area type="monotone" dataKey="savings" stroke={CHART_COLORS.savings} fill="url(#savingsGradient)" strokeWidth={2} name="Savings" />
                    </AreaChart>
                  ) : chartView === 'line' ? (
                    <LineChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                      <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} />
                      <YAxis stroke="#6b7280" tickFormatter={(value) => formatCompactCurrency(value)} tick={{ fill: '#6b7280', fontSize: 12 }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend content={<CustomLegend />} />
                      <Line type="monotone" dataKey="income" stroke={CHART_COLORS.income} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Income" />
                      <Line type="monotone" dataKey="expense" stroke={CHART_COLORS.expense} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Expenses" />
                      <Line type="monotone" dataKey="savings" stroke={CHART_COLORS.savings} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="Savings" />
                    </LineChart>
                  ) : chartView === 'bar' ? (
                    <BarChart data={chartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
                      <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#6b7280', fontSize: 12 }} />
                      <YAxis stroke="#6b7280" tickFormatter={(value) => formatCompactCurrency(value)} tick={{ fill: '#6b7280', fontSize: 12 }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Legend content={<CustomLegend />} />
                      <Bar dataKey="income" fill={CHART_COLORS.income} radius={[4, 4, 0, 0]} name="Income" />
                      <Bar dataKey="expense" fill={CHART_COLORS.expense} radius={[4, 4, 0, 0]} name="Expenses" />
                    </BarChart>
                  ) : chartView === 'pie' ? (
                    <RePieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </RePieChart>
                  ) : (
                    <RadialBarChart
                      width={500}
                      height={300}
                      cx="50%"
                      cy="50%"
                      innerRadius="10%"
                      outerRadius="80%"
                      data={pieData}
                      startAngle={90}
                      endAngle={-270}
                    >
                      <RadialBar
                        minAngle={15}
                        background
                        clockWise
                        dataKey="value"
                        cornerRadius={10}
                        label={{ fill: '#666', position: 'insideStart' }}
                      />
                      <Legend
                        iconSize={10}
                        layout="vertical"
                        verticalAlign="middle"
                        wrapperStyle={{ fontSize: 12 }}
                      />
                      <Tooltip content={<CustomTooltip />} />
                    </RadialBarChart>
                  )}
                </ResponsiveContainer>
              </div>

              {/* Side Panel - Key Metrics */}
              <div className="space-y-4">
                {/* Current Month Summary */}
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-blue-500" />
                    This Month
                  </h3>
                  {pieData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-gray-600 dark:text-gray-400">{item.name}</span>
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {formatCurrency(item.value)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Top Expenses */}
                {categoryData.length > 0 && (
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-red-500" />
                      Top Expenses
                    </h3>
                    {categoryData.map((cat, index) => (
                      <div key={cat.name} className="flex items-center justify-between mb-2">
                        <span className="text-sm text-gray-600 dark:text-gray-400 truncate max-w-[120px]">
                          {index + 1}. {cat.name}
                        </span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatCurrency(cat.amount)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Savings Rate */}
                {chartData.length > 0 && (
                  <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-4 text-white">
                    <h3 className="text-sm font-medium opacity-90 mb-1">Savings Rate</h3>
                    <p className="text-2xl font-bold">
                      {((chartData[chartData.length - 1]?.savingsRate || 0)).toFixed(1)}%
                    </p>
                    <p className="text-xs opacity-75 mt-1">
                      of income saved this month
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* Header with Add Button */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
            <CalendarDays className="h-5 w-5 text-blue-500" />
            Transactions by Year
          </h2>
          <button
            onClick={openCreate}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-medium hover:from-blue-700 hover:to-cyan-600 transition-all hover:scale-105 shadow-lg shadow-blue-600/30 flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Transaction
          </button>
        </div>

        {/* Yearly Transactions */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 animate-pulse">
                <div className="h-6 w-40 bg-gray-200 dark:bg-gray-700 rounded mb-3" />
                <div className="space-y-2">
                  <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded" />
                  <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : yearlyGroups.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white dark:bg-gray-800 p-12 rounded-2xl shadow-sm text-center border border-gray-200 dark:border-gray-700"
          >
            <Wallet className="h-12 w-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600 dark:text-gray-400">No transactions yet</p>
            <button
              onClick={openCreate}
              className="mt-4 text-blue-600 dark:text-blue-400 font-medium hover:underline"
            >
              Add your first transaction
            </button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {yearlyGroups.map((yearGroup) => {
              const isYearExpanded = expandedYears.has(yearGroup.year);
              const yearBalance = yearGroup.totalIncome - yearGroup.totalExpense;
              
              return (
                <motion.div
                  key={yearGroup.year}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700"
                >
                  {/* Year Header */}
                  <button
                    onClick={() => toggleYear(yearGroup.year)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                        <CalendarDays className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="text-left">
                        <h3 className="font-bold text-lg text-gray-900 dark:text-white">
                          {yearGroup.year}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {yearGroup.months.length} months • {yearGroup.months.reduce((sum, m) => sum + m.items.length, 0)} transactions
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="hidden sm:flex items-center gap-3 text-sm">
                        <span className="text-green-600 dark:text-green-400 font-medium">+{formatCurrency(yearGroup.totalIncome)}</span>
                        <span className="text-red-600 dark:text-red-400 font-medium">-{formatCurrency(yearGroup.totalExpense)}</span>
                        <span className={yearBalance >= 0 ? "text-green-600 dark:text-green-400 font-bold" : "text-red-600 dark:text-red-400 font-bold"}>
                          ={formatCurrency(yearBalance)}
                        </span>
                      </div>
                      {isYearExpanded ? (
                        <ChevronUp className="h-5 w-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-400" />
                      )}
                    </div>
                  </button>

                  {/* Year summary for mobile */}
                  <div className="sm:hidden px-6 pb-3 flex gap-3 text-xs border-b border-gray-100 dark:border-gray-700">
                    <span className="text-green-600 dark:text-green-400">+{formatCurrency(yearGroup.totalIncome)}</span>
                    <span className="text-red-600 dark:text-red-400">-{formatCurrency(yearGroup.totalExpense)}</span>
                    <span className={yearBalance >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}>
                      ={formatCurrency(yearBalance)}
                    </span>
                  </div>

                  {/* Months */}
                  <AnimatePresence>
                    {isYearExpanded && (
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: "auto" }}
                        exit={{ height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="bg-gray-50 dark:bg-gray-900/50"
                      >
                        <div className="divide-y divide-gray-100 dark:divide-gray-800">
                          {yearGroup.months.map((month) => {
                            const isMonthExpanded = expandedMonths.has(month.monthKey);
                            
                            return (
                              <div key={month.monthKey} className="bg-white dark:bg-gray-800">
                                {/* Month Header */}
                                <button
                                  onClick={() => toggleMonth(month.monthKey)}
                                  className="w-full px-6 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                >
                                  <div className="flex items-center gap-3">
                                    <Calendar className="h-4 w-4 text-gray-400" />
                                    <div className="text-left">
                                      <h4 className="font-medium text-gray-900 dark:text-white">
                                        {month.monthName}
                                      </h4>
                                      <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {month.items.length} transactions
                                      </p>
                                    </div>
                                  </div>
                                  
                                  <div className="flex items-center gap-4">
                                    <div className="hidden sm:flex items-center gap-2 text-xs">
                                      {month.totalIncome > 0 && (
                                        <span className="text-green-600 dark:text-green-400">+{formatCurrency(month.totalIncome)}</span>
                                      )}
                                      {month.totalExpense > 0 && (
                                        <span className="text-red-600 dark:text-red-400">-{formatCurrency(month.totalExpense)}</span>
                                      )}
                                    </div>
                                    {isMonthExpanded ? (
                                      <ChevronUp className="h-4 w-4 text-gray-400" />
                                    ) : (
                                      <ChevronDown className="h-4 w-4 text-gray-400" />
                                    )}
                                  </div>
                                </button>

                                {/* Month summary for mobile */}
                                <div className="sm:hidden px-6 pb-2 flex gap-2 text-xs">
                                  {month.totalIncome > 0 && (
                                    <span className="text-green-600 dark:text-green-400">+{formatCurrency(month.totalIncome)}</span>
                                  )}
                                  {month.totalExpense > 0 && (
                                    <span className="text-red-600 dark:text-red-400">-{formatCurrency(month.totalExpense)}</span>
                                  )}
                                </div>

                                {/* Month Items */}
                                <AnimatePresence>
                                  {isMonthExpanded && (
                                    <motion.div
                                      initial={{ height: 0 }}
                                      animate={{ height: "auto" }}
                                      exit={{ height: 0 }}
                                      transition={{ duration: 0.2 }}
                                      className="border-t border-gray-100 dark:border-gray-700"
                                    >
                                      <div className="divide-y divide-gray-100 dark:divide-gray-700">
                                        {month.items.map((item) => {
                                          const displayType = mapApiTypeToDisplayType(item.type);
                                          return (
                                            <motion.div
                                              key={item.id}
                                              layout
                                              initial={{ opacity: 0 }}
                                              animate={{ opacity: 1 }}
                                              exit={{ opacity: 0 }}
                                              className="px-6 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                                            >
                                              <div className="flex items-center gap-3 flex-1">
                                                <div
                                                  className={`h-2 w-2 rounded-full ${
                                                    displayType === "Income" ? "bg-green-500" : "bg-red-500"
                                                  }`}
                                                />
                                                <div>
                                                  <p className="font-medium text-gray-900 dark:text-white">
                                                    {item.name}
                                                  </p>
                                                  <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    {format(parseISO(item.date), "MMM d, yyyy")}
                                                  </p>
                                                </div>
                                              </div>
                                              
                                              <div className="flex items-center gap-4">
                                                <span
                                                  className={`font-medium ${
                                                    displayType === "Income" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                                                  }`}
                                                >
                                                  {displayType === "Income" ? "+" : "-"}
                                                  {formatCurrency(item.amount)}
                                                </span>
                                                
                                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                  <button
                                                    onClick={() => openEdit(item)}
                                                    className="p-1.5 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600"
                                                  >
                                                    <Pencil className="h-4 w-4" />
                                                  </button>
                                                  <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="p-1.5 text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600"
                                                  >
                                                    <Trash2 className="h-4 w-4" />
                                                  </button>
                                                </div>
                                              </div>
                                            </motion.div>
                                          );
                                        })}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        )}
      </main>

      {/* Modal Form */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {editingItem ? "Edit Transaction" : "Add Transaction"}
                </h3>
                <button
                  onClick={() => setShowForm(false)}
                  className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                    Description
                  </label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Salary, Groceries"
                    className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                    disabled={submitting}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                      Amount ($)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0.01"
                      value={formAmount}
                      onChange={(e) => setFormAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                      disabled={submitting}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 block">
                      Date
                    </label>
                    <input
                      type="date"
                      value={formDate}
                      onChange={(e) => setFormDate(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow"
                      disabled={submitting}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                    Type
                  </label>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setFormType("Income")}
                      className={`flex-1 py-2 rounded-xl font-medium transition-all ${
                        formType === "Income"
                          ? "bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-lg shadow-green-600/30"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                      disabled={submitting}
                    >
                      Money In
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormType("Expense")}
                      className={`flex-1 py-2 rounded-xl font-medium transition-all ${
                        formType === "Expense"
                          ? "bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg shadow-red-600/30"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                      }`}
                      disabled={submitting}
                    >
                      Money Out
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-medium hover:from-blue-700 hover:to-cyan-600 transition-all disabled:opacity-50 shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <>
                      <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      {editingItem ? "Update Transaction" : "Add Transaction"}
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}