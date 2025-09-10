import React from 'react';

// This would be where the Company microfrontend gets loaded
// In a real implementation, this would use Module Federation to load the remote Company app
function CompanyModule() {
  return (
    <div className="min-h-full p-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h2 className="text-2xl text-gray-900 mb-2">Company Module</h2>
          <p className="text-gray-600 mb-6">
            Enterprise settings and organizational management platform
          </p>
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <p className="text-sm text-indigo-700">
              🚀 This microfrontend would be dynamically loaded using Module Federation
            </p>
            <p className="text-xs text-indigo-600 mt-2">
              In production, this would load the Company React app from port 3005
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyModule;