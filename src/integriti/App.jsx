import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Pages
import Dashboard from './src/pages/Dashboard';
import PolicyGeneratorForm from './src/components/PolicyGeneratorForm';
import PolicyVault from './src/pages/PolicyVault';
import ComplianceAssessment from './src/pages/ComplianceAssessment';
import InternalAudit from './src/pages/InternalAudit';
import UserManagement from './src/pages/UserManagement';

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
    const { LoadingSpinner } = atoms || {};
    if (LoadingSpinner) {
      return <LoadingSpinner message="Loading shared components..." />;
    }
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading shared components...</p>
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
  const { ModuleHeader, LoadingSpinner, usePageInfo } = atoms;
  
  // Use shared hook for page info
  const { title, subtitle } = usePageInfo(atoms, 'integriti');

  // Handle settings click
  const handleSettingsClick = () => {
    console.log('Settings clicked');
    // Add settings logic here
  };

  return (
    <div className="integriti-module">
      {/* Module-specific header using shared component */}
      <ModuleHeader
        title={title}
        subtitle={subtitle}
        status="Active"
        onSettingsClick={handleSettingsClick}
      />

      {/* Module content */}
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route 
            path="/policy-generator" 
            element={<PolicyGeneratorForm atoms={atoms} />} 
          />
          <Route 
            path="/policy-vault" 
            element={<PolicyVault atoms={atoms} />} 
          />
          <Route 
            path="/assessment" 
            element={<ComplianceAssessment atoms={atoms} />} 
          />
          <Route 
            path="/internal-audit" 
            element={<InternalAudit atoms={atoms} />} 
          />
          <Route 
            path="/user-list" 
            element={<UserManagement atoms={atoms} />} 
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
