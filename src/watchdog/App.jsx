import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Mock data for Watchdog module
const dashboardCards = [
  {
    title: 'System Monitoring',
    description: 'Real-time system performance and health monitoring',
    count: '12 Systems',
    trend: '99.8% uptime',
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    title: 'Alert Management',
    description: 'Automated alerting and notification system',
    count: '45 Alerts',
    trend: '3 critical',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    title: 'Performance Metrics',
    description: 'Detailed performance analytics and metrics tracking',
    count: '89 Metrics',
    trend: 'All green',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="pb-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold mb-2">Watchdog Dashboard</h1>
            <p className="text-gray-600">
              Comprehensive system monitoring and alerting platform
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
                <div className={`h-6 w-6 ${card.color}`}>🔍</div>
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
        <h4 className="text-green-800 font-medium mb-2">Watchdog Module Status</h4>
        <p className="text-sm text-green-700">
          ✅ Running independently on port 3004 via Module Federation
        </p>
        <p className="text-xs text-green-600 mt-1">
          System monitoring module loaded successfully
        </p>
      </div>
    </div>
  );
}

function SystemMonitoring() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">System Monitoring</h1>
        <p className="text-gray-600">Real-time system performance and health monitoring</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">📊</div>
        <p className="text-lg mb-2">System Monitoring</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function AlertManagement() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Alert Management</h1>
        <p className="text-gray-600">Automated alerting and notification system</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">🚨</div>
        <p className="text-lg mb-2">Alert Management</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function PerformanceMetrics() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Performance Metrics</h1>
        <p className="text-gray-600">Detailed performance analytics and metrics tracking</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">📈</div>
        <p className="text-lg mb-2">Performance Metrics</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function WatchdogApp() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/system-monitoring" element={<SystemMonitoring />} />
        <Route path="/alert-management" element={<AlertManagement />} />
        <Route path="/performance-metrics" element={<PerformanceMetrics />} />
      </Routes>
    </div>
  );
}

export default WatchdogApp;