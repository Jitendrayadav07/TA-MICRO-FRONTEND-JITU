import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Eye, 
  BarChart3, 
  Monitor, 
  Building, 
  DollarSign,
  ArrowRight,
  TrendingUp,
  Users,
  FileText,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

const modules = [
  {
    name: 'Integriti',
    icon: Shield,
    path: '/integriti',
    description: 'Policy Management & Compliance',
    color: 'blue',
    stats: { policies: 24, assessments: 8, users: 127 },
    status: 'active'
  },
  {
    name: 'Vigil',
    icon: Eye,
    path: '/vigil',
    description: 'Security Monitoring & Threat Detection',
    color: 'red',
    stats: { alerts: 5, scans: 12, incidents: 2 },
    status: 'active'
  },
  {
    name: 'Clarity',
    icon: BarChart3,
    path: '/clarity',
    description: 'Data Analytics & Reporting',
    color: 'green',
    stats: { reports: 12, dashboards: 8, sources: 4 },
    status: 'active'
  },
  {
    name: 'Watchdog',
    icon: Monitor,
    path: '/watchdog',
    description: 'System Monitoring & Alerting',
    color: 'orange',
    stats: { systems: 15, alerts: 8, uptime: '99.9%' },
    status: 'active'
  },
  {
    name: 'Company',
    icon: Building,
    path: '/company',
    description: 'Company Management & Directory',
    color: 'purple',
    stats: { employees: 250, departments: 12, locations: 5 },
    status: 'active'
  },
  {
    name: 'Finance',
    icon: DollarSign,
    path: '/finance',
    description: 'Financial Management & Accounting',
    color: 'emerald',
    stats: { transactions: 1250, budget: '$2.5M', reports: 8 },
    status: 'active'
  },
];

const recentActivity = [
  { type: 'success', message: 'Policy review completed: Data Privacy Policy v2.1', time: '2 hours ago' },
  { type: 'warning', message: 'Assessment deadline approaching: Q4 Compliance Review', time: '4 hours ago' },
  { type: 'info', message: 'New audit assigned: Financial Controls Assessment', time: '1 day ago' },
  { type: 'success', message: 'Security scan completed: No critical vulnerabilities found', time: '2 days ago' },
];

function Home() {
  const getColorClasses = (color) => {
    const colorMap = {
      blue: 'bg-blue-50 border-blue-200 text-blue-700',
      red: 'bg-red-50 border-red-200 text-red-700',
      green: 'bg-green-50 border-green-200 text-green-700',
      orange: 'bg-orange-50 border-orange-200 text-orange-700',
      purple: 'bg-purple-50 border-purple-200 text-purple-700',
      emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    };
    return colorMap[color] || colorMap.blue;
  };

  const getActivityIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      default:
        return <TrendingUp className="h-4 w-4 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome to TrueArmor</h1>
            <p className="text-blue-100 text-lg">
              Your comprehensive security and compliance platform
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">99.9%</div>
            <div className="text-blue-100">System Uptime</div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Policies</p>
              <p className="text-2xl font-bold text-gray-900">24</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Alerts</p>
              <p className="text-2xl font-bold text-gray-900">5</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">127</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Compliance Score</p>
              <p className="text-2xl font-bold text-gray-900">92%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modules Grid */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <Link
                key={module.name}
                to={module.path}
                className="group bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-all duration-200 hover:border-gray-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${getColorClasses(module.color)}`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                      {module.status}
                    </span>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
                  </div>
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{module.name}</h3>
                <p className="text-gray-600 text-sm mb-4">{module.description}</p>
                
                <div className="space-y-2">
                  {Object.entries(module.stats).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                      <span className="text-gray-500 capitalize">{key}:</span>
                      <span className="font-medium text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
              {getActivityIcon(activity.type)}
              <div className="flex-1">
                <p className="text-sm text-gray-900">{activity.message}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
