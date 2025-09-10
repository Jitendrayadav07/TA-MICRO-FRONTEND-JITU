import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Shield, Eye, Search, Users, Building, DollarSign } from 'lucide-react';

const modules = [
  {
    name: 'Integri',
    icon: Shield,
    path: '/integriti',
    active: true,
  },
  {
    name: 'Vigil',
    icon: Eye,
    path: '/vigil',
    active: false,
  },
  {
    name: 'Clarity',
    icon: Search,
    path: '/clarity',
    active: false,
  },
  {
    name: 'Watchdog',
    icon: Users,
    path: '/watchdog',
    active: false,
  },
  {
    name: 'Company',
    icon: Building,
    path: '/company',
    active: false,
  },
  {
    name: 'Finance',
    icon: DollarSign,
    path: '/finance',
    active: false,
  },
];

function ModuleSelector() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const handleModuleClick = (module: any) => {
    navigate(module.path);
  };
  
  return (
    <div className="w-16 bg-gray-950 border-r border-gray-800 flex flex-col items-center py-4">
      <div className="flex flex-col space-y-4">
        {modules.map((module) => {
          const Icon = module.icon;
          const isActive = location.pathname.startsWith(module.path);
          
          return (
            <div
              key={module.name}
              onClick={() => handleModuleClick(module)}
              className={`flex flex-col items-center cursor-pointer group ${
                isActive ? 'text-blue-400' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              <div className={`p-3 rounded-lg transition-colors ${
                isActive 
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
  );
}

export default ModuleSelector;