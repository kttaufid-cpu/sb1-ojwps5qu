import { BarChart3, TrendingUp, AlertTriangle, Plus, Trash2, ArrowUpRight, ArrowDownLeft } from 'lucide-react';
import { useState } from 'react';

interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  date: string;
  isAutoCategorized?: boolean;
}

export function FinanceManager() {
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', description: 'Coffee', amount: 4.50, category: 'Dining', type: 'expense', date: '2026-01-29', isAutoCategorized: true },
    { id: '2', description: 'Salary', amount: 3500, category: 'Income', type: 'income', date: '2026-01-28' },
    { id: '3', description: 'Gas', amount: 45, category: 'Transport', type: 'expense', date: '2026-01-27', isAutoCategorized: true },
    { id: '4', description: 'Gym membership', amount: 50, category: 'Health', type: 'expense', date: '2026-01-26' },
  ]);

  const categoryBudgets = {
    'Dining': { limit: 200, spent: 180 },
    'Transport': { limit: 150, spent: 120 },
    'Health': { limit: 300, spent: 250 },
    'Entertainment': { limit: 250, spent: 80 },
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  const balance = totalIncome - totalExpense;

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const CategoryBudgetCard = ({ category, data }: { category: string; data: any }) => {
    const percentage = Math.min((data.spent / data.limit) * 100, 100);
    const isWarning = percentage > 80;

    return (
      <div className="p-4 rounded-lg bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/50">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-white">{category}</h3>
          {isWarning && <AlertTriangle className="w-4 h-4 text-orange-400" />}
        </div>
        <div className="space-y-2">
          <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full transition-all ${percentage > 80 ? 'bg-red-500' : percentage > 50 ? 'bg-yellow-500' : 'bg-teal-500'}`}
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-400">
            <span>{data.spent.toFixed(2)} / {data.limit.toFixed(2)}</span>
            <span>{Math.round(percentage)}%</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">AI Finance Manager</h1>
        <p className="text-slate-400">Auto-categorized expenses, smart budgets, and financial forecasting</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-6 rounded-lg bg-gradient-to-br from-green-900/40 to-green-950/40 border border-green-500/30 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-400 text-sm font-medium">Total Income</span>
            <ArrowDownLeft className="w-4 h-4 text-green-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">${totalIncome.toFixed(2)}</h2>
          <p className="text-xs text-green-400 mt-2">+2.5% from last month</p>
        </div>

        <div className="p-6 rounded-lg bg-gradient-to-br from-red-900/40 to-red-950/40 border border-red-500/30 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-red-400 text-sm font-medium">Total Expenses</span>
            <ArrowUpRight className="w-4 h-4 text-red-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">${totalExpense.toFixed(2)}</h2>
          <p className="text-xs text-red-400 mt-2">-1.2% from last month</p>
        </div>

        <div className="p-6 rounded-lg bg-gradient-to-br from-teal-900/40 to-cyan-950/40 border border-teal-500/30 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-teal-400 text-sm font-medium">Balance</span>
            <TrendingUp className="w-4 h-4 text-teal-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">${balance.toFixed(2)}</h2>
          <p className="text-xs text-teal-400 mt-2">Healthy savings trend</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Recent Transactions</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {transactions.slice().reverse().map(t => (
              <div key={t.id} className="flex items-center justify-between p-4 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-slate-600/50 transition-all">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-white">{t.description}</h3>
                    {t.isAutoCategorized && (
                      <span className="text-xs px-2 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">Auto</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400">{t.category}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`font-semibold ${t.type === 'income' ? 'text-green-400' : 'text-slate-300'}`}>
                    {t.type === 'income' ? '+' : '-'}${t.amount.toFixed(2)}
                  </span>
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="text-slate-400 hover:text-red-400 transition-colors p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Budget Overview</h2>
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(categoryBudgets).map(([category, data]) => (
              <CategoryBudgetCard key={category} category={category} data={data} />
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 rounded-lg border border-teal-500/30 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 backdrop-blur-sm">
        <div className="space-y-3">
          <h3 className="font-semibold text-teal-300">Financial Insights</h3>
          <ul className="text-sm text-slate-300 space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-teal-400 mt-1">•</span>
              <span>Your spending in Dining is trending up 15% this month. Consider setting reminders.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-400 mt-1">•</span>
              <span>Based on current trends, you'll exceed your Entertainment budget in 5 days.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-400 mt-1">•</span>
              <span>Suggested savings rate: 35% (currently at 38%) - excellent!</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}