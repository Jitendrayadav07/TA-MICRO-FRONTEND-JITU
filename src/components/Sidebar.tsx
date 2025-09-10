import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  BarChart3, 
  FileText, 
  Vault, 
  ClipboardCheck, 
  FileSearch, 
  Users,
  Diamond,
  FileX,
  Shield,
  Eye,
  Settings,
  DollarSign,
  Headphones,
  Play,
  Moon,
  LogOut
} from 'lucide-react';

const modules = [
  {
    name: 'Integri',
    icon: Diamond,
    active: true,
  },
  {
    name: 'Vigil',
    icon: FileX,
    active: false,
  },
  {
    name: 'Clarity',
    icon: Shield,
    active: false,
  },
  {
    name: 'Watchdog',
    icon: Eye,
    active: false,
  },
  {
    name: 'Company',
    icon: Settings,
    active: false,
  },
  {
    name: 'Finance',
    icon: DollarSign,
    active: false,
  },
];

const menuItems = [
  {
    name: 'Dashboard',
    href: '/integriti',
    icon: BarChart3,
  },
  {
    name: 'Policy Generator',
    href: '/integriti/policy-generator',
    icon: FileText,
  },
  {
    name: 'Policy Vault',
    href: '/integriti/policy-vault',
    icon: Vault,
  },
  {
    name: 'Assessment',
    href: '/integriti/assessment',
    icon: ClipboardCheck,
  },
  {
    name: 'Internal Audit',
    href: '/integriti/internal-audit',
    icon: FileSearch,
  },
  {
    name: 'User List',
    href: '/integriti/user-list',
    icon: Users,
  },
];

function Sidebar() {
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="flex h-full bg-gray-900 text-white">
      {/* Left Module Panel */}
      <div className="w-16 flex flex-col items-center py-6 bg-gray-950 border-r border-gray-800">
        {/* Logo */}
        <div className="mb-6">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-gray-900 rounded-full relative">
              <div className="absolute inset-0.5 bg-gray-900 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Module Icons */}
        <div className="flex flex-col space-y-4">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <div
                key={module.name}
                className={`flex flex-col items-center cursor-pointer group ${
                  module.active ? 'text-blue-400' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <div className={`p-3 rounded-lg transition-colors ${
                  module.active 
                    ? 'bg-blue-600 text-white' 
                    : 'hover:bg-gray-800 text-gray-400 hover:text-white'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs mt-1.5 text-center leading-tight">{module.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Menu Panel */}
      <div className="flex-1 flex flex-col">
        {/* Header with Logo */}
        <div className="px-6 py-5 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-gray-900 rounded-full relative">
                <div className="absolute inset-0.5 bg-gray-900 rounded-full"></div>
              </div>
            </div>
            <span className="text-lg font-semibold text-white tracking-wide">TRUEARMOR</span>
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 px-4 py-6">
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href || 
                (item.href !== '/integriti' && location.pathname.startsWith(item.href));
              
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

        {/* Bottom Section */}
        <div className="px-4 py-4 border-t border-gray-800">
          {/* Support Icons */}
          <div className="flex items-center justify-center space-x-4 mb-4">
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <Headphones className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <Play className="w-5 h-5" />
            </button>
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-gray-400 hover:text-white transition-colors"
            >
              <Moon className="w-5 h-5" />
            </button>
          </div>

          {/* Logout */}
          <button className="flex items-center w-full px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
            <LogOut className="w-5 h-5 mr-3" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;