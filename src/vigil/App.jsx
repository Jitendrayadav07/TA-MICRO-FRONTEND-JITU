import React, { Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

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
    if (path === '/vigil' || path === '/vigil/') {
      return { title: 'Vigil Dashboard from micro frontend', subtitle: 'Security Monitoring & Threat Detection Overview' };
    }
    if (path.includes('/monitoring')) {
      return { title: 'Security Monitoring', subtitle: 'Real-time security monitoring and alerts' };
    }
    if (path.includes('/alerts')) {
      return { title: 'Security Alerts', subtitle: 'Manage and respond to security alerts' };
    }
    if (path.includes('/surveillance')) {
      return { title: 'Surveillance', subtitle: 'Video surveillance and monitoring systems' };
    }
    if (path.includes('/security-events')) {
      return { title: 'Security Events', subtitle: 'Track and analyze security events' };
    }
    return { title: 'Vigil', subtitle: 'Security Monitoring & Threat Detection Platform' };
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
    <div className="vigil-module">
      {/* Module-specific header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">{pageInfo.title}</h1>
            <p className="text-sm text-gray-600 mt-1">{pageInfo.subtitle}</p>
          </div>
          <div className="flex items-center space-x-3">
            <Badge className="bg-red-100 text-red-800 border-red-200">Monitoring</Badge>
            <Button variant="outline" size="sm">
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Module content */}
      <div className="p-6">
        <Routes>
          <Route path="/" element={
            <Card>
              <CardHeader>
                <h3>Vigil Dashboard</h3>
                <p className="text-muted-foreground">Security monitoring and threat detection overview</p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-2xl font-semibold text-red-600">12</div>
                        <div className="text-sm text-muted-foreground">Active Threats</div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-2xl font-semibold text-green-600">98%</div>
                        <div className="text-sm text-muted-foreground">System Health</div>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="text-2xl font-semibold text-blue-600">24/7</div>
                        <div className="text-sm text-muted-foreground">Monitoring</div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          } />
          <Route path="/monitoring" element={
            <Card>
              <CardHeader>
                <h3>Security Monitoring</h3>
                <p className="text-muted-foreground">Real-time security monitoring and alerts</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-gray-500">Monitoring dashboard coming soon...</p>
                </div>
              </CardContent>
            </Card>
          } />
          <Route path="/alerts" element={
            <Card>
              <CardHeader>
                <h3>Security Alerts</h3>
                <p className="text-muted-foreground">Manage and respond to security alerts</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-gray-500">Alerts management coming soon...</p>
                </div>
              </CardContent>
            </Card>
          } />
          <Route path="/surveillance" element={
            <Card>
              <CardHeader>
                <h3>Surveillance</h3>
                <p className="text-muted-foreground">Video surveillance and monitoring systems</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-gray-500">Surveillance system coming soon...</p>
                </div>
              </CardContent>
            </Card>
          } />
          <Route path="/security-events" element={
            <Card>
              <CardHeader>
                <h3>Security Events</h3>
                <p className="text-muted-foreground">Track and analyze security events</p>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <p className="text-gray-500">Security events tracking coming soon...</p>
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
