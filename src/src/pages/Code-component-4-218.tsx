import React from 'react';

function Home() {
  const modules = [
    {
      name: 'Integriti',
      description: 'Policy management and compliance platform',
      status: 'active',
      version: '1.2.0',
      lastUpdated: '2 hours ago',
      port: '3001',
    },
    {
      name: 'Vigil',
      description: 'Security monitoring and threat detection',
      status: 'active',
      version: '1.0.0',
      lastUpdated: 'Ready',
      port: '3002',
    },
    {
      name: 'Clarity',
      description: 'Analytics and reporting dashboard',
      status: 'active',
      version: '1.0.0',
      lastUpdated: 'Ready',
      port: '3003',
    },
    {
      name: 'Watchdog',
      description: 'System monitoring and alerts',
      status: 'active',
      version: '1.0.0',
      lastUpdated: 'Ready',
      port: '3004',
    },
    {
      name: 'Company',
      description: 'Company management and HR',
      status: 'active',
      version: '1.0.0',
      lastUpdated: 'Ready',
      port: '3005',
    },
    {
      name: 'Finance',
      description: 'Financial management and budgeting',
      status: 'active',
      version: '1.0.0',
      lastUpdated: 'Ready',
      port: '3006',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-semibold mb-4">Welcome to TrueArmor Platform</h1>
        <p className="text-muted-foreground max-w-3xl">
          This is a <strong>true microfrontend architecture</strong> where each business module operates independently. 
          Modules can be developed, deployed, and scaled by different teams while sharing 
          common infrastructure and design patterns through Webpack Module Federation.
        </p>
      </div>

      {/* Platform Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium mb-4">Architecture</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• Webpack Module Federation</li>
            <li>• Independent deployments</li>
            <li>• Shared dependencies</li>
            <li>• Runtime integration</li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium mb-4">Development</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• Team autonomy</li>
            <li>• Isolated development</li>
            <li>• Dynamic loading</li>
            <li>• Error boundaries</li>
          </ul>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-medium mb-4">Technology</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• React 18</li>
            <li>• React Router v6</li>
            <li>• Tailwind CSS</li>
            <li>• TypeScript</li>
          </ul>
        </div>
      </div>

      {/* Available Modules */}
      <div>
        <h2 className="text-2xl font-medium mb-6">Available Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <div key={module.name} className="bg-white border border-gray-200 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium">{module.name}</h3>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  module.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {module.status === 'active' ? 'Active' : 'Coming Soon'}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{module.description}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Port:</span>
                  <span className="font-mono text-blue-600">{module.port}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Version:</span>
                  <span>{module.version}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span>{module.lastUpdated}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* True Microfrontend Status */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="text-lg font-medium text-green-800 mb-3">✅ True Microfrontend Architecture Active</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h4 className="font-medium text-green-700 mb-2">Architecture Compliance:</h4>
            <ul className="text-green-600 space-y-1">
              <li>✅ Independent Development</li>
              <li>✅ Independent Deployment</li>
              <li>✅ Runtime Integration</li>
              <li>✅ Module Federation</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-green-700 mb-2">Implementation:</h4>
            <ul className="text-green-600 space-y-1">
              <li>✅ Dynamic Module Loading</li>
              <li>✅ Shared Dependencies</li>
              <li>✅ Error Boundaries</li>
              <li>✅ Separate Build Processes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;