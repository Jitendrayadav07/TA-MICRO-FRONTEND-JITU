import React, { Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Dashboard from './src/pages/Dashboard';
import PolicyGeneratorForm from './src/components/PolicyGeneratorForm';

function App() {
  const location = useLocation();
  
  // Import atoms from Shell via Module Federation
  const [atoms, setAtoms] = React.useState(null);
  
  React.useEffect(() => {
    const loadAtoms = async () => {
      try {
        const atomsModule = await import('shell/atoms');
        setAtoms(atomsModule);
      } catch (error) {
        console.error('Failed to load shell atoms:', error);
      }
    };
    
    loadAtoms();
  }, []);

  // Get current page info for header
  const getPageInfo = () => {
    const path = location.pathname;
    if (path === '/integriti' || path === '/integriti/') {
      return { title: 'Integriti Dashboard from micro frontend', subtitle: 'Policy Management & Compliance Overview' };
    }
    if (path.includes('/policy-generator')) {
      return { title: 'Policy Generator', subtitle: 'Create and manage compliance policies' };
    }
    if (path.includes('/policy-vault')) {
      return { title: 'Policy Vault', subtitle: 'Secure storage for all policies' };
    }
    if (path.includes('/assessment')) {
      return { title: 'Compliance Assessment', subtitle: 'Assess compliance with current policies' };
    }
    if (path.includes('/internal-audit')) {
      return { title: 'Internal Audit', subtitle: 'Internal audit management and tracking' };
    }
    if (path.includes('/user-list')) {
      return { title: 'User Management', subtitle: 'Manage user access and permissions' };
    }
    return { title: 'Integriti', subtitle: 'Policy Management & Compliance Platform' };
  };

  const pageInfo = getPageInfo();

  if (!atoms) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-gray-600">Loading shared components...</div>
        </div>
      </div>
    );
  }

  const { Card, CardHeader, CardContent, Badge, Button } = atoms;

  return (
    <div className="integriti-module">
      {/* Module-specific header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{pageInfo.title}</h1>
            <p className="text-sm text-gray-600 mt-1">{pageInfo.subtitle}</p>
          </div>
          <div className="flex items-center space-x-3">
            <Badge className="bg-green-100 text-green-800 border-green-200">Active</Badge>
            <Button variant="outline" size="sm">
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Module content */}
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/policy-generator" element={<PolicyGeneratorForm atoms={atoms} />} />
          <Route path="/policy-vault" element={
            <Card>
              <CardHeader>
                <h3>Policy Vault</h3>
                <p className="text-muted-foreground">Secure storage for all policies</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-surface border rounded-md">
                    <span>Security Policy v2.1</span>
                    <Badge variant="outline" className="text-info border-info">Updated</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surface border rounded-md">
                    <span>Privacy Policy v1.5</span>
                    <Badge variant="outline" className="text-warning border-warning">Review Needed</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-surface border rounded-md">
                    <span>Data Retention Policy v1.2</span>
                    <Badge variant="outline" className="text-success border-success">Approved</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          } />
          <Route path="/assessment" element={
            <Card>
              <CardHeader>
                <h3>Compliance Assessment</h3>
                <p className="text-muted-foreground">Assess compliance with current policies</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-2xl font-semibold text-success">92%</div>
                        <div className="text-sm text-muted-foreground">Overall Compliance</div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-2xl font-semibold text-warning">3</div>
                        <div className="text-sm text-muted-foreground">Pending Reviews</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          } />
          <Route path="/internal-audit" element={
            <Card>
              <CardHeader>
                <h3>Internal Audit</h3>
                <p className="text-muted-foreground">Internal audit management and tracking</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-gray-500">Internal Audit functionality coming soon...</p>
                </div>
              </CardContent>
            </Card>
          } />
          <Route path="/user-list" element={
            <Card>
              <CardHeader>
                <h3>User Management</h3>
                <p className="text-muted-foreground">Manage user access and permissions</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-gray-500">User Management functionality coming soon...</p>
                </div>
              </CardContent>
            </Card>
          } />
        </Routes>
      </div>
    </div>
  );
}

export default App;
