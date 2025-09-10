import React from 'react';

// This would be where the Finance microfrontend gets loaded
// In a real implementation, this would use Module Federation to load the remote Finance app
function FinanceModule() {
  return (
    <div className="min-h-full p-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl text-gray-900 mb-2">Finance Module</h2>
          <p className="text-gray-600 mb-6">
            Financial management and budgeting platform
          </p>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <p className="text-sm text-emerald-700">
              🚀 This microfrontend would be dynamically loaded using Module Federation
            </p>
            <p className="text-xs text-emerald-600 mt-2">
              In production, this would load the Finance React app from port 3006
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FinanceModule;