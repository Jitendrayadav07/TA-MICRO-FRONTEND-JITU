import React from 'react';

// This would be where the Clarity microfrontend gets loaded
// In a real implementation, this would use Module Federation to load the remote Clarity app
function ClarityModule() {
  return (
    <div className="min-h-full p-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h2 className="text-2xl text-gray-900 mb-2">Clarity Module</h2>
          <p className="text-gray-600 mb-6">
            Analytics and reporting platform for data insights
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-700">
              🚀 This microfrontend would be dynamically loaded using Module Federation
            </p>
            <p className="text-xs text-green-600 mt-2">
              In production, this would load the Clarity React app from port 3003
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClarityModule;