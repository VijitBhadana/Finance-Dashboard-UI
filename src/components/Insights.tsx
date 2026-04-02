import { useMemo } from 'react';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { Transaction } from '../lib/database.types';

type InsightsProps = {
  transactions: Transaction[];
};

export function Insights({ transactions }: InsightsProps) {
  const insights = useMemo(() => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();

    const currentMonthTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear;
    });

    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    const lastMonthTransactions = transactions.filter(t => {
      const date = new Date(t.date);
      return date.getMonth() === lastMonth && date.getFullYear() === lastMonthYear;
    });

    const currentExpenses = currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const lastExpenses = lastMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenseChange = lastExpenses > 0 ? ((currentExpenses - lastExpenses) / lastExpenses) * 100 : 0;

    const categoryTotals: { [key: string]: number } = {};
    currentMonthTransactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
      });

    const topCategory = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)[0];

    const avgDailyExpense = currentExpenses / new Date().getDate();

    return {
      currentExpenses,
      lastExpenses,
      expenseChange,
      topCategory: topCategory ? { name: topCategory[0], amount: topCategory[1] } : null,
      avgDailyExpense,
      transactionCount: currentMonthTransactions.length,
    };
  }, [transactions]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Insights</h3>

      <div className="space-y-4">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-blue-100 dark:bg-blue-900/40 rounded-lg">
              {insights.expenseChange > 0 ? (
                <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              ) : (
                <TrendingDown className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              )}
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-gray-900 dark:text-white mb-1">Monthly Spending Trend</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Your expenses are{' '}
                <span
                  className={`font-semibold ${
                    insights.expenseChange > 0
                      ? 'text-red-600 dark:text-red-400'
                      : 'text-green-600 dark:text-green-400'
                  }`}
                >
                  {Math.abs(insights.expenseChange).toFixed(1)}% {insights.expenseChange > 0 ? 'higher' : 'lower'}
                </span>{' '}
                than last month (${insights.lastExpenses.toFixed(2)} → ${insights.currentExpenses.toFixed(2)})
              </p>
            </div>
          </div>
        </div>

        {insights.topCategory && (
          <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/40 rounded-lg">
                <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 dark:text-white mb-1">Top Spending Category</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-semibold text-orange-600 dark:text-orange-400">
                    {insights.topCategory.name}
                  </span>{' '}
                  is your highest expense this month at ${insights.topCategory.amount.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg. Daily Spending</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              ${insights.avgDailyExpense.toFixed(2)}
            </p>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Transactions This Month</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{insights.transactionCount}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
