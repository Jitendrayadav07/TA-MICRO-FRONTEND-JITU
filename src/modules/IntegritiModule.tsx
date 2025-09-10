import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { 
  FileText, 
  Vault, 
  ClipboardCheck, 
  Search, 
  Users,
  TrendingUp,
  AlertTriangle,
  CheckCircle 
} from 'lucide-react';

// Dashboard Component
function Dashboard() {
  const dashboardCards = [
    {
      title: 'Policy Generator',
      description: 'Create and manage organizational policies with AI assistance',
      icon: FileText,
      status: 'active',
      count: '24 Policies',
      trend: '+3 this week',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Policy Vault',
      description: 'Secure storage and version control for all policies',
      icon: Vault,
      status: 'active',
      count: '156 Documents',
      trend: '+12 updated',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Assessment',
      description: 'Compliance assessments and gap analysis tools',
      icon: ClipboardCheck,
      status: 'active',
      count: '8 Active',
      trend: '92% avg score',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      title: 'Internal Audit',
      description: 'Audit planning, execution, and reporting workflows',
      icon: Search,
      status: 'active',
      count: '5 Ongoing',
      trend: '2 completed',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      title: 'User List',
      description: 'Manage users, roles, and access permissions',
      icon: Users,
      status: 'active',
      count: '127 Users',
      trend: '+5 this month',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
  ];

  const recentActivity = [
    { type: 'success', message: 'Policy review completed: Data Privacy Policy v2.1', time: '2 hours ago' },
    { type: 'warning', message: 'Assessment deadline approaching: Q4 Compliance Review', time: '4 hours ago' },
    { type: 'info', message: 'New audit assigned: Financial Controls Assessment', time: '1 day ago' },
    { type: 'success', message: 'Policy published: Remote Work Guidelines', time: '2 days ago' },
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      default:
        return <TrendingUp className="h-4 w-4 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="pb-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="mb-2">Integriti Dashboard returned ?</h1>
            <p className="text-muted-foreground">
              Comprehensive policy management and compliance platform
            </p>
          </div>
          <Badge className="bg-green-100 text-green-800">
            Module Active
          </Badge>
        </div>
      </div>

      {/* Main Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dashboardCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg ${card.bgColor}`}>
                    <Icon className={`h-6 w-6 ${card.color}`} />
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {card.status}
                  </Badge>
                </div>
                <CardTitle className="text-lg">{card.title}</CardTitle>
                <CardDescription className="text-sm">
                  {card.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-medium">{card.count}</p>
                    <p className="text-sm text-muted-foreground">{card.trend}</p>
                  </div>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Activity & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates across all modules</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/20 rounded-lg">
                  {getActivityIcon(activity.type)}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{activity.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Getting Started Guide */}
        <Card>
          <CardHeader>
            <CardTitle>🚀 Getting Started - Run This App Locally</CardTitle>
            <CardDescription>Simple steps to run the microfrontend application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Step 1 */}
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="mb-2 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">1</span>
                Install Dependencies
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                Install all required packages for the unified application
              </p>
              <div className="bg-gray-950 text-green-400 p-3 rounded-md text-sm font-mono">
                <div># Install all dependencies</div>
                <div>npm install</div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="border-l-4 border-green-500 pl-4">
              <h4 className="mb-2 flex items-center gap-2">
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">2</span>
                Start Development Server
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                Start the React development server
              </p>
              <div className="bg-gray-950 text-green-400 p-3 rounded-md text-sm font-mono">
                <div># Start the application</div>
                <div>npm start</div>
                <div className="text-yellow-400"># Runs on http://localhost:3000</div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="border-l-4 border-purple-500 pl-4">
              <h4 className="mb-2 flex items-center gap-2">
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">3</span>
                Access Application
              </h4>
              <div className="bg-blue-50 border border-blue-200 p-3 rounded-md">
                <div className="text-sm">
                  🌐 Open: <code className="bg-blue-100 px-2 py-1 rounded text-blue-800">http://localhost:3000</code>
                </div>
                <div className="text-xs text-blue-600 mt-1">
                  Navigate between modules using the left sidebar
                </div>
              </div>
            </div>

            {/* Alternative Commands */}
            <div className="border-l-4 border-indigo-500 pl-4">
              <h4 className="mb-2 flex items-center gap-2">
                <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full">⚡</span>
                Alternative Commands
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                Other ways to run the application
              </p>
              <div className="space-y-2">
                <div className="bg-gray-950 text-green-400 p-2 rounded-md text-sm font-mono">
                  <div>npm run dev    # Development mode</div>
                </div>
                <div className="bg-gray-950 text-green-400 p-2 rounded-md text-sm font-mono">
                  <div>npm run build  # Production build</div>
                </div>
              </div>
            </div>

            {/* Project Structure */}
            <div className="border-l-4 border-orange-500 pl-4">
              <h4 className="mb-2 flex items-center gap-2">
                <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">📁</span>
                Current Structure
              </h4>
              <div className="bg-gray-50 p-3 rounded-md text-sm font-mono">
                <div>├── App.tsx         (Main entry)</div>
                <div>├── components/     (UI components)</div>
                <div>├── modules/        (Module views)</div>
                <div>├── pages/          (Home page)</div>
                <div>├── shell/          (Future: Port 3000)</div>
                <div>└── integriti/      (Future: Port 3001)</div>
              </div>
            </div>

            {/* Current Architecture */}
            <div className="bg-blue-50 border border-blue-200 p-4 rounded-md">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-blue-800">Current Architecture</h4>
                <Badge className="bg-blue-100 text-blue-800">Single App Mode</Badge>
              </div>
              <p className="text-sm text-blue-700 mb-2">
                🏗️ Currently running as a unified React application that simulates microfrontend behavior
              </p>
              <p className="text-xs text-blue-600">
                The shell/ and integriti/ folders contain future Module Federation configurations
              </p>
            </div>

            {/* Future Architecture */}
            <div className="bg-green-50 border border-green-200 p-4 rounded-md">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-green-800">Future: True Microfrontends</h4>
                <Badge className="bg-green-100 text-green-800">Module Federation</Badge>
              </div>
              <p className="text-sm text-green-700">
                ✅ Ready for independent deployment with Webpack Module Federation
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Individual Page Components
function PolicyGenerator() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-border">
        <h1 className="mb-2">Policy Generator</h1>
        <p className="text-muted-foreground">
          Create and manage organizational policies with AI assistance
        </p>
      </div>
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <FileText className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <p className="text-lg mb-2">Policy Generator Module</p>
            <p className="text-muted-foreground">Feature coming soon...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function PolicyVault() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-border">
        <h1 className="mb-2">Policy Vault</h1>
        <p className="text-muted-foreground">
          Secure storage and version control for all policies
        </p>
      </div>
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <Vault className="h-12 w-12 text-green-600 mx-auto mb-4" />
            <p className="text-lg mb-2">Policy Vault Module</p>
            <p className="text-muted-foreground">Feature coming soon...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function Assessment() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-border">
        <h1 className="mb-2">Assessment</h1>
        <p className="text-muted-foreground">
          Compliance assessments and gap analysis tools
        </p>
      </div>
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <ClipboardCheck className="h-12 w-12 text-purple-600 mx-auto mb-4" />
            <p className="text-lg mb-2">Assessment Module</p>
            <p className="text-muted-foreground">Feature coming soon...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function InternalAudit() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-border">
        <h1 className="mb-2">Internal Audit</h1>
        <p className="text-muted-foreground">
          Audit planning, execution, and reporting workflows
        </p>
      </div>
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <Search className="h-12 w-12 text-orange-600 mx-auto mb-4" />
            <p className="text-lg mb-2">Internal Audit Module</p>
            <p className="text-muted-foreground">Feature coming soon...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function UserList() {
  return (
    <div className="space-y-6">
      <div className="pb-6 border-b border-border">
        <h1 className="mb-2">User List</h1>
        <p className="text-muted-foreground">
          Manage users, roles, and access permissions
        </p>
      </div>
      <Card>
        <CardContent className="flex items-center justify-center h-64">
          <div className="text-center">
            <Users className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
            <p className="text-lg mb-2">User List Module</p>
            <p className="text-muted-foreground">Feature coming soon...</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Main Module Component with Routing
function IntegritiModule() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/policy-generator" element={<PolicyGenerator />} />
      <Route path="/policy-vault" element={<PolicyVault />} />
      <Route path="/assessment" element={<Assessment />} />
      <Route path="/internal-audit" element={<InternalAudit />} />
      <Route path="/user-list" element={<UserList />} />
    </Routes>
  );
}

export default IntegritiModule;