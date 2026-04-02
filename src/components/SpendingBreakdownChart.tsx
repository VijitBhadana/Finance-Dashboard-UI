import { useMemo } from 'react';
import { Transaction } from '../lib/database.types';

type SpendingBreakdownChartProps = {
  transactions: Transaction[];
};

const COLORS = [
  'rgb(239, 68, 68)',
  'rgb(249, 115, 22)',
  'rgb(234, 179, 8)',
  'rgb(34, 197, 94)',
  'rgb(59, 130, 246)',
  'rgb(168, 85, 247)',
  'rgb(236, 72, 153)',
];

export function SpendingBreakdownChart({ transactions }: SpendingBreakdownChartProps) {
  const chartData = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const categoryTotals: { [key: string]: number } = {};

    expenses.forEach(transaction => {
      categoryTotals[transaction.category] =
        (categoryTotals[transaction.category] || 0) + transaction.amount;
    });

    const total = Object.values(categoryTotals).reduce((sum, val) => sum + val, 0);

    const categories = Object.entries(categoryTotals)
      .sort(([, a], [, b]) => b - a)
      .map(([category, amount], index) => ({
        category,
        amount,
        percentage: (amount / total) * 100,
        color: COLORS[index % COLORS.length],
      }));

    return { categories, total };
  }, [transactions]);

  if (chartData.categories.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spending by Category</h3>
        <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">
          No expense data available
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Spending by Category</h3>
      <div className="flex flex-col lg:flex-row items-center gap-6">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
            {chartData.categories.reduce((acc, item, index) => {
              const startAngle = acc.endAngle;
              const endAngle = startAngle + (item.percentage / 100) * 360;
              const largeArcFlag = item.percentage > 50 ? 1 : 0;

              const startX = 50 + 40 * Math.cos((Math.PI * startAngle) / 180);
              const startY = 50 + 40 * Math.sin((Math.PI * startAngle) / 180);
              const endX = 50 + 40 * Math.cos((Math.PI * endAngle) / 180);
              const endY = 50 + 40 * Math.sin((Math.PI * endAngle) / 180);

              acc.paths.push(
                <path
                  key={index}
                  d={`M 50 50 L ${startX} ${startY} A 40 40 0 ${largeArcFlag} 1 ${endX} ${endY} Z`}
                  fill={item.color}
                  className="hover:opacity-80 transition-opacity cursor-pointer"
                />
              );

              acc.endAngle = endAngle;
              return acc;
            }, { paths: [] as JSX.Element[], endAngle: 0 }).paths}
            <circle cx="50" cy="50" r="20" fill="white" className="dark:fill-gray-800" />
          </svg>
        </div>

        <div className="flex-1 w-full space-y-3">
          {chartData.categories.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-gray-700 dark:text-gray-300 truncate">{item.category}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  ${item.amount.toFixed(2)}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400 w-12 text-right">
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
