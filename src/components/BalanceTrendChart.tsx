import { useMemo } from 'react';
import { Transaction } from '../lib/database.types';

type BalanceTrendChartProps = {
  transactions: Transaction[];
};

export function BalanceTrendChart({ transactions }: BalanceTrendChartProps) {
  const chartData = useMemo(() => {
    const sortedTransactions = [...transactions].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    let runningBalance = 0;
    const balanceByDate: { [key: string]: number } = {};

    sortedTransactions.forEach(transaction => {
      const change = transaction.type === 'income' ? transaction.amount : -transaction.amount;
      runningBalance += change;
      balanceByDate[transaction.date] = runningBalance;
    });

    const dates = Object.keys(balanceByDate);
    const balances = Object.values(balanceByDate);

    const minBalance = Math.min(...balances, 0);
    const maxBalance = Math.max(...balances);
    const range = maxBalance - minBalance || 1;

    return {
      dates,
      balances,
      minBalance,
      maxBalance,
      range,
    };
  }, [transactions]);

  if (chartData.dates.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Balance Trend</h3>
        <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
          No transaction data available
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Balance Trend</h3>
      <div className="relative h-64">
        <svg className="w-full h-full" viewBox="0 0 800 250" preserveAspectRatio="none">
          <defs>
            <linearGradient id="balanceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgb(59, 130, 246)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {chartData.balances.map((balance, index) => {
            const x = (index / (chartData.dates.length - 1)) * 800;
            const y = 250 - ((balance - chartData.minBalance) / chartData.range) * 220;
            const nextX = ((index + 1) / (chartData.dates.length - 1)) * 800;
            const nextY = index < chartData.balances.length - 1
              ? 250 - ((chartData.balances[index + 1] - chartData.minBalance) / chartData.range) * 220
              : y;

            return (
              <g key={index}>
                {index < chartData.balances.length - 1 && (
                  <>
                    <path
                      d={`M ${x} ${y} L ${nextX} ${nextY} L ${nextX} 250 L ${x} 250 Z`}
                      fill="url(#balanceGradient)"
                    />
                    <line
                      x1={x}
                      y1={y}
                      x2={nextX}
                      y2={nextY}
                      stroke="rgb(59, 130, 246)"
                      strokeWidth="2"
                    />
                  </>
                )}
                <circle
                  cx={x}
                  cy={y}
                  r="4"
                  fill="rgb(59, 130, 246)"
                  className="hover:r-6 transition-all cursor-pointer"
                />
              </g>
            );
          })}
        </svg>
        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
          <span>{new Date(chartData.dates[0]).toLocaleDateString()}</span>
          <span>{new Date(chartData.dates[chartData.dates.length - 1]).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
}
