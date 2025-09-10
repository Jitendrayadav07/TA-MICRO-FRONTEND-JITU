import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';

function App() {
  // Import atoms from Shell via Module Federation
  const [atoms, setAtoms] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  
  React.useEffect(() => {
    const loadAtoms = async () => {
      try {
        setLoading(true);
        setError(null);
        const atomsModule = await import('shell/atoms');
        setAtoms(atomsModule);
      } catch (err) {
        setError(err);
        console.error('Failed to load shell atoms:', err);
      } finally {
        setLoading(false);
      }
    };
    
    loadAtoms();
  }, []);

  // Handle loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <div className="text-gray-600">Loading shared components...</div>
        </div>
      </div>
    );
  }

  // Handle error state
  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-2">Error Loading Components</div>
          <p className="text-gray-600">Failed to load shared components. Please refresh the page.</p>
        </div>
      </div>
    );
  }

  // Extract shared components and hooks from atoms
  const { ModuleHeader, Card, CardHeader, CardContent, Badge, Button, usePageInfo } = atoms;
  
  // Use shared hook for page info
  const { title, subtitle } = usePageInfo(atoms, 'vigil');

  // Handle settings click
  const handleSettingsClick = () => {
    console.log('Settings clicked');
    // Add settings logic here
  };

  return (
    <div className="vigil-module">
      {/* Module-specific header using shared component */}
      <ModuleHeader
        title={title}
        subtitle={subtitle}
        status="Monitoring"
        onSettingsClick={handleSettingsClick}
      />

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
