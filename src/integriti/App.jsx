import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Hooks
import { useAtoms } from './src/hooks/useAtoms';
import { usePageInfo } from './src/hooks/usePageInfo';

// Components
import ModuleHeader from './src/components/ModuleHeader';
import LoadingSpinner from './src/components/LoadingSpinner';

// Pages
import Dashboard from './src/pages/Dashboard';
import PolicyGeneratorForm from './src/components/PolicyGeneratorForm';
import PolicyVault from './src/pages/PolicyVault';
import ComplianceAssessment from './src/pages/ComplianceAssessment';
import InternalAudit from './src/pages/InternalAudit';
import UserManagement from './src/pages/UserManagement';

function App() {
  const { atoms, loading, error } = useAtoms();
  const { title, subtitle } = usePageInfo();

  // Handle loading state
  if (loading) {
    return <LoadingSpinner message="Loading shared components..." />;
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

  // Handle settings click
  const handleSettingsClick = () => {
    console.log('Settings clicked');
    // Add settings logic here
  };

  return (
    <div className="integriti-module">
      {/* Module-specific header */}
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
