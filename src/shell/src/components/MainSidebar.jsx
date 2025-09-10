import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, FileText, Archive, ClipboardCheck, UserCheck, Users,
  Monitor, AlertTriangle, Camera, Shield, TrendingUp, Settings,
  ChevronRight, Home
} from 'lucide-react';

// Different navigation items for each module
const moduleMenuItems = {
  integriti: [
    { name: 'Dashboard', href: '/integriti', icon: BarChart3, badge: null },
    { name: 'Policy Generator', href: '/integriti/policy-generator', icon: FileText, badge: 'New' },
    { name: 'Policy Vault', href: '/integriti/policy-vault', icon: Archive, badge: null },
    { name: 'Assessment', href: '/integriti/assessment', icon: ClipboardCheck, badge: '24' },
    { name: 'Internal Audit', href: '/integriti/internal-audit', icon: UserCheck, badge: null },
    { name: 'User List', href: '/integriti/user-list', icon: Users, badge: '127' },
  ],
  vigil: [
    { name: 'Dashboard', href: '/vigil', icon: BarChart3, badge: null },
    { name: 'Security Monitoring', href: '/vigil/security-monitoring', icon: Monitor, badge: '5' },
    { name: 'Vulnerability Scan', href: '/vigil/vulnerability-scan', icon: AlertTriangle, badge: '2' },
    { name: 'Incident Response', href: '/vigil/incident-response', icon: Shield, badge: null },
    { name: 'Threat Intelligence', href: '/vigil/threat-intelligence', icon: Camera, badge: null },
    { name: 'Security Reports', href: '/vigil/security-reports', icon: FileText, badge: null },
  ],
  clarity: [
    { name: 'Dashboard', href: '/clarity', icon: BarChart3, badge: null },
    { name: 'Analytics', href: '/clarity/analytics', icon: TrendingUp, badge: null },
    { name: 'Reports', href: '/clarity/reports', icon: FileText, badge: '12' },
    { name: 'Data Sources', href: '/clarity/data-sources', icon: Monitor, badge: null },
  ],
  watchdog: [
    { name: 'Dashboard', href: '/watchdog', icon: BarChart3, badge: null },
    { name: 'System Health', href: '/watchdog/system-health', icon: Monitor, badge: null },
    { name: 'Alerts', href: '/watchdog/alerts', icon: AlertTriangle, badge: '8' },
    { name: 'Logs', href: '/watchdog/logs', icon: FileText, badge: null },
  ],
  company: [
    { name: 'Dashboard', href: '/company', icon: BarChart3, badge: null },
    { name: 'Directory', href: '/company/directory', icon: Users, badge: null },
    { name: 'Departments', href: '/company/departments', icon: Building, badge: null },
    { name: 'Settings', href: '/company/settings', icon: Settings, badge: null },
  ],
  finance: [
    { name: 'Dashboard', href: '/finance', icon: BarChart3, badge: null },
    { name: 'Transactions', href: '/finance/transactions', icon: FileText, badge: null },
    { name: 'Reports', href: '/finance/reports', icon: TrendingUp, badge: null },
    { name: 'Budget', href: '/finance/budget', icon: DollarSign, badge: null },
  ],
};

function MainSidebar() {
  const location = useLocation();
  
  // Determine current module from pathname
  const currentModule = location.pathname.split('/')[1] || 'integriti';
  const menuItems = moduleMenuItems[currentModule] || moduleMenuItems.integriti;
  
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col shadow-sm">
      {/* Module Header */}
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 capitalize flex items-center">
              <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
              {currentModule}
            </h3>
            <p className="text-sm text-gray-500">Module Navigation</p>
          </div>
          <div className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
            Active
          </div>
        </div>
      </div>
      
      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-3 space-y-1">
          {/* Home link */}
          <Link
            to="/"
            className={`flex items-center px-3 py-2 rounded-lg mb-1 transition-colors ${
              location.pathname === '/' 
                ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <Home className="w-5 h-5 mr-3" />
            <span className="text-sm">Home</span>
          </Link>
          
          {/* Module items */}
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-3 py-2 rounded-lg mb-1 transition-colors group ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="text-sm flex-1">{item.name}</span>
                {item.badge && (
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item.badge === 'New' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {isActive && (
                  <ChevronRight className="w-4 h-4 ml-2" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>
      
      {/* Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-xs text-gray-500 text-center">
          TrueArmor Platform v1.0
        </div>
      </div>
    </div>
  );
}

export default MainSidebar;
