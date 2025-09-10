import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Mock data for Finance module
const dashboardCards = [
  {
    title: 'Financial Reports',
    description: 'Comprehensive financial reporting and analysis tools',
    count: '$2.4M Revenue',
    trend: '+15% this quarter',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'Budget Management',
    description: 'Budget planning, tracking, and variance analysis',
    count: '18 Budgets',
    trend: '92% on target',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Expense Tracking',
    description: 'Real-time expense monitoring and approval workflows',
    count: '$156K Expenses',
    trend: '45 pending',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="pb-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Finance Dashboard</h1>
            <p className="text-gray-600">
              Complete financial management and accounting platform
            </p>
          </div>
          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
            Module Active
          </span>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dashboardCards.map((card, index) => (
          <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg ${card.bgColor}`}>
                <div className={`h-6 w-6 ${card.color}`}>💰</div>
              </div>
              <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                active
              </span>
            </div>
            <h3 className="text-lg font-medium mb-2">{card.title}</h3>
            <p className="text-sm text-gray-600 mb-4">{card.description}</p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-semibold">{card.count}</p>
                <p className="text-sm text-gray-500">{card.trend}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Module Info */}
      <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
        <h4 className="text-green-800 font-medium mb-2">Finance Module Status</h4>
        <p className="text-sm text-green-700">
          ✅ Running independently on port 3006 via Module Federation
        </p>
        <p className="text-xs text-green-600 mt-1">
          Financial management module loaded successfully
        </p>
      </div>
    </div>
  );
}

function FinancialReports() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Financial Reports</h1>
        <p className="text-gray-600">Comprehensive financial reporting and analysis tools</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">📊</div>
        <p className="text-lg mb-2">Financial Reports</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function BudgetManagement() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Budget Management</h1>
        <p className="text-gray-600">Budget planning, tracking, and variance analysis</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">📈</div>
        <p className="text-lg mb-2">Budget Management</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function ExpenseTracking() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Expense Tracking</h1>
        <p className="text-gray-600">Real-time expense monitoring and approval workflows</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">💳</div>
        <p className="text-lg mb-2">Expense Tracking</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function FinanceApp() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/financial-reports" element={<FinancialReports />} />
        <Route path="/budget-management" element={<BudgetManagement />} />
        <Route path="/expense-tracking" element={<ExpenseTracking />} />
      </Routes>
    </div>
  );
}

export default FinanceApp;