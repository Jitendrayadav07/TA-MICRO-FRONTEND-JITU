import React from 'react';
import { Settings, Bell } from 'lucide-react';

function Navbar() {
  return (
    <nav className="h-14 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
      {/* Left side - Logo */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center">
          <div className="w-5 h-5 border-2 border-white rounded-full relative">
            <div className="absolute inset-0.5 bg-white rounded-full"></div>
          </div>
        </div>
        <span className="text-lg font-semibold text-gray-900 tracking-wide">TRUEARMOR</span>
      </div>
      
      {/* Right side - Controls */}
      <div className="flex items-center space-x-4">
        {/* Settings */}
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
          <Settings className="w-5 h-5" />
        </button>
        
        {/* Notifications */}
        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors relative">
          <Bell className="w-5 h-5" />
          {/* Notification badge */}
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        {/* User Profile */}
        <div className="flex items-center space-x-2 pl-4 border-l border-gray-200">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-sm">
            {3}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;