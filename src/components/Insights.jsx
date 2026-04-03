import React from 'react';
import { formatCurrency } from '../utils/helpers';
import { TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';

export default function Insights({ transactions }) {
  const expenses = transactions.filter(t => t.type === 'expense');
  
  const categoryTotals = expenses.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const highestCategory = Object.keys(categoryTotals).reduce((a, b) => categoryTotals[a] > categoryTotals[b] ? a : b, '');

  return (
    <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl">
      <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
        <AlertCircle className="w-5 h-5 mr-2 text-blue-600" /> Key Insights
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <p className="text-sm text-gray-500">Highest Spending Area</p>
          <p className="text-lg font-bold text-gray-900 flex items-center mt-1">
            <TrendingDown className="w-4 h-4 text-red-500 mr-2" />
            {highestCategory || 'N/A'} ({formatCurrency(categoryTotals[highestCategory] || 0)})
          </p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <p className="text-sm text-gray-500">Largest Single Income</p>
          <p className="text-lg font-bold text-gray-900 flex items-center mt-1">
            <TrendingUp className="w-4 h-4 text-green-500 mr-2" />
            {formatCurrency(Math.max(...transactions.filter(t => t.type === 'income').map(t => t.amount), 0))}
          </p>
        </div>
      </div>
    </div>
  );
}