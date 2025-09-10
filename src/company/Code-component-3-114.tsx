import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Mock data for Company module
const dashboardCards = [
  {
    title: 'Organization Chart',
    description: 'Visual representation of company structure and hierarchy',
    count: '247 Employees',
    trend: '+12 this month',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50',
  },
  {
    title: 'HR Management',
    description: 'Employee management and human resources workflows',
    count: '34 Departments',
    trend: '95% satisfaction',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    title: 'Company Assets',
    description: 'Asset management and inventory tracking system',
    count: '1,234 Assets',
    trend: '89% utilization',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="pb-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Company Dashboard</h1>
            <p className="text-gray-600">
              Comprehensive company management and organizational tools
            </p>
          </div>
          <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">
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
                <div className={`h-6 w-6 ${card.color}`}>🏢</div>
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
      <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-lg">
        <h4 className="text-indigo-800 font-medium mb-2">Company Module Status</h4>
        <p className="text-sm text-indigo-700">
          ✅ Running independently on port 3005 via Module Federation
        </p>
        <p className="text-xs text-indigo-600 mt-1">
          Company management module loaded successfully
        </p>
      </div>
    </div>
  );
}

function OrganizationChart() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Organization Chart</h1>
        <p className="text-gray-600">Visual representation of company structure and hierarchy</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">🏗️</div>
        <p className="text-lg mb-2">Organization Chart</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function HrManagement() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">HR Management</h1>
        <p className="text-gray-600">Employee management and human resources workflows</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">👥</div>
        <p className="text-lg mb-2">HR Management</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function CompanyAssets() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Company Assets</h1>
        <p className="text-gray-600">Asset management and inventory tracking system</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">📦</div>
        <p className="text-lg mb-2">Company Assets</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function CompanyApp() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/organization-chart" element={<OrganizationChart />} />
        <Route path="/hr-management" element={<HrManagement />} />
        <Route path="/company-assets" element={<CompanyAssets />} />
      </Routes>
    </div>
  );
}

export default CompanyApp;