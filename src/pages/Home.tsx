import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

function Home() {
  const modules = [
    {
      name: 'Integriti',
      description: 'Policy management and compliance platform',
      status: 'active',
      version: '1.2.0',
      lastUpdated: '2 hours ago',
    },
    {
      name: 'Vigil',
      description: 'Security monitoring and threat detection',
      status: 'coming-soon',
      version: '0.1.0',
      lastUpdated: 'In development',
    },
    {
      name: 'Clarity',
      description: 'Analytics and reporting dashboard',
      status: 'coming-soon',
      version: '0.1.0',
      lastUpdated: 'In development',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="mb-4">Welcome to the Platform</h1>
        <p className="text-muted-foreground max-w-3xl">
          This is a microfrontend platform where each business module operates independently. 
          Modules can be developed, deployed, and scaled by different teams while sharing 
          common infrastructure and design patterns.
        </p>
      </div>

      {/* Platform Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Architecture</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Webpack Module Federation</li>
              <li>• Independent deployments</li>
              <li>• Shared dependencies</li>
              <li>• Runtime integration</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Development</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Team autonomy</li>
              <li>• Isolated development</li>
              <li>• Shared UI components</li>
              <li>• Common routing</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Technology</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• React 18</li>
              <li>• React Router v6</li>
              <li>• Tailwind CSS</li>
              <li>• TypeScript</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Available Modules */}
      <div>
        <h2 className="mb-6">Available Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {modules.map((module) => (
            <Card key={module.name} className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{module.name}</CardTitle>
                  <Badge variant={module.status === 'active' ? 'default' : 'secondary'}>
                    {module.status === 'active' ? 'Active' : 'Coming Soon'}
                  </Badge>
                </div>
                <CardDescription>{module.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Version:</span>
                    <span>{module.version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Updated:</span>
                    <span>{module.lastUpdated}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Getting Started Guide */}
      <Card>
        <CardHeader>
          <CardTitle>🚀 Getting Started - Run This App Locally</CardTitle>
          <CardDescription>
            Follow these simple steps to get your microfrontend application running
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1 */}
          <div className="border-l-4 border-blue-500 pl-4">
            <h4 className="mb-2 flex items-center gap-2">
              <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">1</span>
              Install Dependencies
            </h4>
            <p className="text-sm text-muted-foreground mb-3">
              Install dependencies for both Shell and Integriti modules
            </p>
            <div className="space-y-2">
              <div className="bg-gray-950 text-green-400 p-3 rounded-md text-sm font-mono">
                <div># Install Shell app dependencies</div>
                <div>cd shell</div>
                <div>npm install</div>
              </div>
              <div className="bg-gray-950 text-green-400 p-3 rounded-md text-sm font-mono">
                <div># Install Integriti module dependencies</div>
                <div>cd ../integriti</div>
                <div>npm install</div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="border-l-4 border-green-500 pl-4">
            <h4 className="mb-2 flex items-center gap-2">
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">2</span>
              Start the Applications
            </h4>
            <p className="text-sm text-muted-foreground mb-3">
              Run both applications in separate terminals for development
            </p>
            
            {/* Terminal 1 */}
            <div className="mb-4">
              <div className="text-sm mb-2 text-muted-foreground">Terminal 1: Shell App (Port 3000)</div>
              <div className="bg-gray-950 text-green-400 p-3 rounded-md text-sm font-mono">
                <div>cd shell</div>
                <div>npm start</div>
                <div className="text-yellow-400"># Runs on http://localhost:3000</div>
              </div>
            </div>

            {/* Terminal 2 */}
            <div>
              <div className="text-sm mb-2 text-muted-foreground">Terminal 2: Integriti Module (Port 3001)</div>
              <div className="bg-gray-950 text-green-400 p-3 rounded-md text-sm font-mono">
                <div>cd integriti</div>
                <div>npm start</div>
                <div className="text-yellow-400"># Runs on http://localhost:3001</div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="border-l-4 border-purple-500 pl-4">
            <h4 className="mb-2 flex items-center gap-2">
              <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">3</span>
              Access the Application
            </h4>
            <p className="text-sm text-muted-foreground mb-3">
              Open your browser and navigate to the Shell application
            </p>
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-md">
              <div className="text-sm">
                🌐 Open: <code className="bg-blue-100 px-2 py-1 rounded text-blue-800">http://localhost:3000</code>
              </div>
              <div className="text-xs text-blue-600 mt-1">
                The Shell app will automatically load the Integriti module from port 3001
              </div>
            </div>
          </div>

          {/* File Structure Info */}
          <div className="border-l-4 border-orange-500 pl-4">
            <h4 className="mb-2 flex items-center gap-2">
              <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">📁</span>
              Project Structure
            </h4>
            <div className="bg-gray-50 p-3 rounded-md text-sm font-mono">
              <div>├── shell/           (Shell App - Port 3000)</div>
              <div>├── integriti/       (Integriti Module - Port 3001)</div>
              <div>├── components/      (Shared Components)</div>
              <div>├── modules/         (Module Loaders)</div>
              <div>└── styles/          (Global Styles)</div>
            </div>
          </div>

          {/* Troubleshooting */}
          <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-md">
            <h4 className="mb-2 flex items-center gap-2">
              ⚠️ Troubleshooting
            </h4>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• Make sure both applications are running on their respective ports</li>
              <li>• If ports are busy, check and kill existing processes</li>
              <li>• Clear browser cache if modules don't load properly</li>
              <li>• Ensure Node.js version is compatible (v16+ recommended)</li>
            </ul>
          </div>

          {/* Additional Commands */}
          <div className="bg-green-50 border border-green-200 p-4 rounded-md">
            <h4 className="mb-2">✅ You're Ready!</h4>
            <p className="text-sm text-green-800">
              Once both applications are running, you can navigate between modules using the sidebar. 
              The microfrontend architecture allows independent development and deployment of each module.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default Home;