import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Mock data for Vigil module
const dashboardCards = [
  {
    title: 'Security Monitoring',
    description: 'Real-time security threat detection and monitoring',
    count: '24 Active Alerts',
    trend: '+3 this hour',
    color: 'text-red-600',
    bgColor: 'bg-red-50',
  },
  {
    title: 'Vulnerability Scan',
    description: 'Automated vulnerability scanning and assessment',
    count: '156 Scans',
    trend: '12 critical found',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    title: 'Incident Response',
    description: 'Security incident management and response workflows',
    count: '8 Open Incidents',
    trend: '2 resolved today',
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
            <h1 className="text-2xl font-semibold mb-2">Vigil Dashboard</h1>
            <p className="text-gray-600">
              Comprehensive security monitoring and threat detection platform
            </p>
          </div>
          <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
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
                <div className={`h-6 w-6 ${card.color}`}>🛡️</div>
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
        <h4 className="text-blue-800 font-medium mb-2">Vigil Module Status</h4>
        <p className="text-sm text-blue-700">
          ✅ Running independently on port 3002 via Module Federation
        </p>
        <p className="text-xs text-blue-600 mt-1">
          Security monitoring module loaded successfully
        </p>
      </div>
    </div>
  );
}

function SecurityMonitoring() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Security Monitoring</h1>
        <p className="text-gray-600">Real-time security threat detection and monitoring</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">🛡️</div>
        <p className="text-lg mb-2">Security Monitoring Module</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function VulnerabilityScan() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Vulnerability Scan</h1>
        <p className="text-gray-600">Automated vulnerability scanning and assessment</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">🔍</div>
        <p className="text-lg mb-2">Vulnerability Scanner</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function IncidentResponse() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-2">Incident Response</h1>
        <p className="text-gray-600">Security incident management and response workflows</p>
      </div>
      <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
        <div className="text-4xl mb-4">🚨</div>
        <p className="text-lg mb-2">Incident Response</p>
        <p className="text-gray-600">Feature coming soon...</p>
      </div>
    </div>
  );
}

function VigilApp() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/security-monitoring" element={<SecurityMonitoring />} />
        <Route path="/vulnerability-scan" element={<VulnerabilityScan />} />
        <Route path="/incident-response" element={<IncidentResponse />} />
      </Routes>
    </div>
  );
}

export default VigilApp;