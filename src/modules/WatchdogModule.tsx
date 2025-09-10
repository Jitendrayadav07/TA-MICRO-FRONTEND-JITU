import React from 'react';

// This would be where the Watchdog microfrontend gets loaded
// In a real implementation, this would use Module Federation to load the remote Watchdog app
function WatchdogModule() {
  return (
    <div className="min-h-full p-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="text-2xl text-gray-900 mb-2">Watchdog Module</h2>
          <p className="text-gray-600 mb-6">
            User management and access control platform
          </p>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <p className="text-sm text-orange-700">
              🚀 This microfrontend would be dynamically loaded using Module Federation
            </p>
            <p className="text-xs text-orange-600 mt-2">
              In production, this would load the Watchdog React app from port 3004
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WatchdogModule;