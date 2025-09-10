import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Mock data for Clarity module
const dashboardCards = [
  {
    title: 'Business Intelligence',
    description: 'Advanced analytics and business intelligence dashboards',
    count: '47 Reports',
    trend: '+8 this week',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    title: 'Data Visualization',
    description: 'Interactive charts and data visualization tools',
    count: '23 Dashboards',
    trend: '156 views today',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'KPI Tracking',
    description: 'Key performance indicators monitoring and tracking',
    count: '34 KPIs',
    trend: '92% targets met',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="pb-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Clarity Dashboard</h1>
            <p className="text-gray-600">
              Advanced business intelligence and data analytics platform
            </p>
          </div>
          <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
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
                <div className={`h-6 w-6 ${card.color}`}>📊</div>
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
      <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
        <h4 className="text-blue-800 font-medium mb-2">Clarity Module Status</h4>
        <p className="text-sm text-blue-700">
          ✅ Running independently on port 3003 via Module Federation
        </p>
        <p className="text-xs text-blue-600 mt-1">
          Business intelligence module loaded successfully
        </p>
      </div>
    </div>
  );
}

function BusinessIntelligence() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Business Intelligence</h1>
        <p className="text-gray-600">Advanced analytics and business intelligence dashboards</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">📈</div>
        <p className="text-lg mb-2">Business Intelligence</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function DataVisualization() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Data Visualization</h1>
        <p className="text-gray-600">Interactive charts and data visualization tools</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">📊</div>
        <p className="text-lg mb-2">Data Visualization</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function KpiTracking() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">KPI Tracking</h1>
        <p className="text-gray-600">Key performance indicators monitoring and tracking</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">🎯</div>
        <p className="text-lg mb-2">KPI Tracking</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function ClarityApp() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/business-intelligence" element={<BusinessIntelligence />} />
        <Route path="/data-visualization" element={<DataVisualization />} />
        <Route path="/kpi-tracking" element={<KpiTracking />} />
      </Routes>
    </div>
  );
}

export default ClarityApp;