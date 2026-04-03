import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardOverview from './components/DashboardOverview';
import TransactionsTable from './components/TransactionsTable';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {/* Main Content Area */}
      <div className="ml-64 flex-1 p-8">
        <header className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            {activeTab === 'dashboard' ? 'Financial Overview' : 'Transactions'}
          </h2>
          <p className="text-gray-500 mt-1">Manage and track your financial activity.</p>
        </header>

        <main>
          {activeTab === 'dashboard' ? <DashboardOverview /> : <TransactionsTable />}
        </main>
      </div>
    </div>
  );
}

export default App;