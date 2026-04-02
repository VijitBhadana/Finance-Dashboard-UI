import { useMemo, useState } from 'react';
import { Wallet, TrendingUp, TrendingDown, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SummaryCard } from './SummaryCard';
import { BalanceTrendChart } from './BalanceTrendChart';
import { SpendingBreakdownChart } from './SpendingBreakdownChart';
import { TransactionList } from './TransactionList';
import { Insights } from './Insights';
import { TransactionModal } from './TransactionModal';

export function Dashboard() {
  const { transactions, loading, error, role } = useApp();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const summary = useMemo(() => {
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

    const currentIncome = currentMonthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const currentExpenses = currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const lastIncome = lastMonthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const lastExpenses = lastMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const currentBalance = currentIncome - currentExpenses;
    const lastBalance = lastIncome - lastExpenses;

    const incomeChange = lastIncome > 0 ? ((currentIncome - lastIncome) / lastIncome) * 100 : 0;
    const expensesChange = lastExpenses > 0 ? ((currentExpenses - lastExpenses) / lastExpenses) * 100 : 0;
    const balanceChange = lastBalance !== 0 ? ((currentBalance - lastBalance) / Math.abs(lastBalance)) * 100 : 0;

    return {
      balance: currentBalance,
      income: currentIncome,
      expenses: currentExpenses,
      balanceChange,
      incomeChange,
      expensesChange,
    };
  }, [transactions]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-6 max-w-md">
          <h3 className="text-lg font-semibold text-red-900 dark:text-red-200 mb-2">Error Loading Data</h3>
          <p className="text-red-700 dark:text-red-300">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Overview</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              {role === 'admin' ? 'Manage' : 'View'} your financial activity
            </p>
          </div>
          {role === 'admin' && (
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="w-5 h-5" />
              Add Transaction
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <SummaryCard
            title="Total Balance"
            value={`$${summary.balance.toFixed(2)}`}
            change={{
              value: `${summary.balanceChange.toFixed(1)}%`,
              isPositive: summary.balanceChange >= 0,
            }}
            icon={Wallet}
            iconColor="bg-blue-600"
          />
          <SummaryCard
            title="Income"
            value={`$${summary.income.toFixed(2)}`}
            change={{
              value: `${summary.incomeChange.toFixed(1)}%`,
              isPositive: summary.incomeChange >= 0,
            }}
            icon={TrendingUp}
            iconColor="bg-green-600"
          />
          <SummaryCard
            title="Expenses"
            value={`$${summary.expenses.toFixed(2)}`}
            change={{
              value: `${summary.expensesChange.toFixed(1)}%`,
              isPositive: summary.expensesChange < 0,
            }}
            icon={TrendingDown}
            iconColor="bg-red-600"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <BalanceTrendChart transactions={transactions} />
          <SpendingBreakdownChart transactions={transactions} />
        </div>

        <div className="mb-8">
          <Insights transactions={transactions} />
        </div>

        <TransactionList />
      </div>

      <TransactionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        transaction={null}
      />
    </div>
  );
}
