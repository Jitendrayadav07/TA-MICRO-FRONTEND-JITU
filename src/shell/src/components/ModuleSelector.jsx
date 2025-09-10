import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Shield, 
  Eye, 
  BarChart3, 
  Monitor, 
  Building, 
  DollarSign,
  ChevronRight
} from 'lucide-react';

const modules = [
  {
    name: 'Integriti',
    icon: Shield,
    path: '/integriti',
    description: 'Policy Management & Compliance',
    color: 'blue',
    active: true,
  },
  {
    name: 'Vigil',
    icon: Eye,
    path: '/vigil',
    description: 'Security Monitoring & Threat Detection',
    color: 'red',
    active: true,
  },
  {
    name: 'Clarity',
    icon: BarChart3,
    path: '/clarity',
    description: 'Data Analytics & Reporting',
    color: 'green',
    active: true,
  },
  {
    name: 'Watchdog',
    icon: Monitor,
    path: '/watchdog',
    description: 'System Monitoring & Alerting',
    color: 'orange',
    active: true,
  },
  {
    name: 'Company',
    icon: Building,
    path: '/company',
    description: 'Company Management & Directory',
    color: 'purple',
    active: true,
  },
  {
    name: 'Finance',
    icon: DollarSign,
    path: '/finance',
    description: 'Financial Management & Accounting',
    color: 'emerald',
    active: true,
  },
];

function ModuleSelector() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const getColorClasses = (color) => {
    const colorMap = {
      blue: 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100',
      red: 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100',
      green: 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100',
      orange: 'bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100',
      purple: 'bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100',
      emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100',
    };
    return colorMap[color] || colorMap.blue;
  };
  
  const isActive = (path) => {
    return location.pathname.startsWith(path);
  };
  
  return (
    <div className="w-16 bg-gray-900 flex flex-col items-center py-4 space-y-2">
      {/* Logo */}
      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center mb-4">
        <Shield className="w-6 h-6 text-white" />
      </div>
      
      {/* Module Icons */}
      {modules.map((module) => {
        const Icon = module.icon;
        const active = isActive(module.path);
        
        return (
          <div key={module.name} className="relative group">
            <button
              onClick={() => navigate(module.path)}
              className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-200 ${
                active 
                  ? getColorClasses(module.color)
                  : 'text-gray-400 hover:text-gray-300 hover:bg-gray-800'
              }`}
              title={module.description}
            >
              <Icon className="w-6 h-6" />
            </button>
            
            {/* Tooltip */}
            <div className="absolute left-full ml-2 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
              <div className="font-medium">{module.name}</div>
              <div className="text-xs text-gray-300">{module.description}</div>
              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45"></div>
            </div>
            
            {/* Active indicator */}
            {active && (
              <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1 w-1 h-8 bg-current rounded-l-full"></div>
            )}
          </div>
        );
      })}
      
      {/* Bottom spacer */}
      <div className="flex-1"></div>
      
      {/* Settings */}
      <button className="w-12 h-12 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-300 hover:bg-gray-800 transition-colors">
        <Settings className="w-5 h-5" />
      </button>
    </div>
  );
}

export default ModuleSelector;
