import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, FileText, Vault, ClipboardCheck, UserCheck, Users,
  Monitor, AlertTriangle, Camera, Shield,
  Search, TrendingUp, FileBarChart, Database,
  UserPlus, Settings, Lock, Key,
  Building2, Calendar, Mail, Phone,
  CreditCard, Receipt, PiggyBank, TrendingDown
} from 'lucide-react';

// Different navigation items for each module
const moduleMenuItems = {
  integriti: [
    { name: 'Dashboard', href: '/integriti', icon: BarChart3 },
    { name: 'Policy Generator', href: '/integriti/policy-generator', icon: FileText },
    { name: 'Policy Vault', href: '/integriti/policy-vault', icon: Vault },
    { name: 'Assessment', href: '/integriti/assessment', icon: ClipboardCheck },
    { name: 'Internal Audit', href: '/integriti/internal-audit', icon: UserCheck },
    { name: 'User List', href: '/integriti/user-list', icon: Users },
  ],
  vigil: [
    { name: 'Dashboard', href: '/vigil', icon: BarChart3 },
    { name: 'Security Monitoring', href: '/vigil/security-monitoring', icon: Monitor },
    { name: 'Vulnerability Scan', href: '/vigil/vulnerability-scan', icon: AlertTriangle },
    { name: 'Incident Response', href: '/vigil/incident-response', icon: Shield },
  ],
  clarity: [
    { name: 'Dashboard', href: '/clarity', icon: BarChart3 },
    { name: 'Business Intelligence', href: '/clarity/business-intelligence', icon: TrendingUp },
    { name: 'Data Visualization', href: '/clarity/data-visualization', icon: FileBarChart },
    { name: 'KPI Tracking', href: '/clarity/kpi-tracking', icon: Database },
  ],
  watchdog: [
    { name: 'Dashboard', href: '/watchdog', icon: BarChart3 },
    { name: 'System Monitoring', href: '/watchdog/system-monitoring', icon: Monitor },
    { name: 'Alert Management', href: '/watchdog/alert-management', icon: AlertTriangle },
    { name: 'Performance Metrics', href: '/watchdog/performance-metrics', icon: TrendingUp },
  ],
  company: [
    { name: 'Dashboard', href: '/company', icon: BarChart3 },
    { name: 'Organization Chart', href: '/company/organization-chart', icon: Building2 },
    { name: 'HR Management', href: '/company/hr-management', icon: Users },
    { name: 'Company Assets', href: '/company/company-assets', icon: Database },
  ],
  finance: [
    { name: 'Dashboard', href: '/finance', icon: BarChart3 },
    { name: 'Financial Reports', href: '/finance/financial-reports', icon: FileBarChart },
    { name: 'Budget Management', href: '/finance/budget-management', icon: PiggyBank },
    { name: 'Expense Tracking', href: '/finance/expense-tracking', icon: CreditCard },
  ],
};

function MainSidebar() {
  const location = useLocation();
  
  // Determine current module from pathname
  const currentModule = location.pathname.split('/')[1] || 'integriti';
  const menuItems = moduleMenuItems[currentModule as keyof typeof moduleMenuItems] || moduleMenuItems.integriti;
  
  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Module Title */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 capitalize">
          {currentModule}
        </h3>
        <p className="text-sm text-gray-500">Module Navigation</p>
      </div>
      
      {/* Navigation Items */}
      <nav className="flex-1 overflow-y-auto py-4">
        <div className="px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-3 py-2 rounded-lg mb-1 transition-colors ${
                  isActive 
                    ? 'bg-blue-50 text-blue-700 border border-blue-200' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="text-sm">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default MainSidebar;