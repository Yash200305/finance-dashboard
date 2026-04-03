import React from 'react';
import { LayoutDashboard, Receipt, UserCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Sidebar({ activeTab, setActiveTab }) {
  const { role, setRole } = useStore();

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen p-4 flex flex-col justify-between fixed">
      <div>
        <h1 className="text-2xl font-bold text-blue-600 mb-8 px-4">Zorvyn Fin</h1>
        <nav className="space-y-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Overview
          </button>
          <button
            onClick={() => setActiveTab('transactions')}
            className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${activeTab === 'transactions' ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Receipt className="w-5 h-5 mr-3" />
            Transactions
          </button>
        </nav>
      </div>

      <div className="p-4 bg-gray-50 rounded-lg border border-gray-100">
        <div className="flex items-center text-sm font-medium text-gray-700 mb-3">
          <UserCircle className="w-5 h-5 mr-2" />
          Active Role: {role}
        </div>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full bg-white border border-gray-300 text-gray-900 text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block p-2"
        >
          <option value="Viewer">Viewer (Read Only)</option>
          <option value="Admin">Admin (Full Access)</option>
        </select>
      </div>
    </div>
  );
}