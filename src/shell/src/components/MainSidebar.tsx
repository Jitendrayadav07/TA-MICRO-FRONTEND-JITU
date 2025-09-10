import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, FileText, Archive, ClipboardCheck, UserCheck, Users,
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
    { name: 'Policy Archive', href: '/integriti/policy-vault', icon: Archive },
    { name: 'Assessment', href: '/integriti/assessment', icon: ClipboardCheck },
    { name: 'Internal Audit', href: '/integriti/internal-audit', icon: UserCheck },
    { name: 'User List', href: '/integriti/user-list', icon: Users },
  ],
  vigil: [
    { name: 'Dashboard', href: '/vigil', icon: BarChart3 },
    { name: 'Monitoring', href: '/vigil/monitoring', icon: Monitor },
    { name: 'Alerts', href: '/vigil/alerts', icon: AlertTriangle },
    { name: 'Surveillance', href: '/vigil/surveillance', icon: Camera },
    { name: 'Security Events', href: '/vigil/security-events', icon: Shield },
  ],
  clarity: [
    { name: 'Dashboard', href: '/clarity', icon: BarChart3 },
    { name: 'Analytics', href: '/clarity/analytics', icon: Search },
    { name: 'Reports', href: '/clarity/reports', icon: FileBarChart },
    { name: 'Data Sources', href: '/clarity/data-sources', icon: Database },
    { name: 'Insights', href: '/clarity/insights', icon: TrendingUp },
  ],
  watchdog: [
    { name: 'Dashboard', href: '/watchdog', icon: BarChart3 },
    { name: 'User Management', href: '/watchdog/users', icon: Users },
    { name: 'Access Control', href: '/watchdog/access-control', icon: Lock },
    { name: 'Permissions', href: '/watchdog/permissions', icon: Key },
    { name: 'Add User', href: '/watchdog/add-user', icon: UserPlus },
  ],
  company: [
    { name: 'Dashboard', href: '/company', icon: BarChart3 },
    { name: 'Organization', href: '/company/organization', icon: Building2 },
    { name: 'Settings', href: '/company/settings', icon: Settings },
    { name: 'Calendar', href: '/company/calendar', icon: Calendar },
    { name: 'Communications', href: '/company/communications', icon: Mail },
  ],
  finance: [
    { name: 'Dashboard', href: '/finance', icon: BarChart3 },
    { name: 'Accounts', href: '/finance/accounts', icon: CreditCard },
    { name: 'Transactions', href: '/finance/transactions', icon: Receipt },
    { name: 'Budget', href: '/finance/budget', icon: PiggyBank },
    { name: 'Reports', href: '/finance/reports', icon: TrendingDown },
  ],
};

function MainSidebar() {
  const location = useLocation();
  
  // Determine current module based on pathname
  const getCurrentModule = () => {
    const path = location.pathname;
    if (path.startsWith('/integriti')) return 'integriti';
    if (path.startsWith('/vigil')) return 'vigil';
    if (path.startsWith('/clarity')) return 'clarity';
    if (path.startsWith('/watchdog')) return 'watchdog';
    if (path.startsWith('/company')) return 'company';
    if (path.startsWith('/finance')) return 'finance';
    return 'integriti'; // default
  };

  const currentModule = getCurrentModule();
  const menuItems = moduleMenuItems[currentModule] || moduleMenuItems.integriti;

  return (
    <div className="w-56 bg-gray-900 text-white border-r border-gray-800">
      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href || 
              (item.href !== `/${currentModule}` && location.pathname.startsWith(item.href));
            
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center px-4 py-3 rounded-lg transition-colors relative ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="text-sm">{item.name}</span>
                {isActive && (
                  <div className="absolute right-3 w-1 h-1 bg-white rounded-full"></div>
                )}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default MainSidebar;