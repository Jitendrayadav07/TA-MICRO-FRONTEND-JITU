import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ErrorBoundary from './components/ErrorBoundary';

// Dynamic imports for microfrontends
const IntegritiApp = React.lazy(() => 
  import('integriti/App').catch(() => ({
    default: () => (
      <div className="p-8 text-center">
        <div className="text-red-500 mb-4">❌ Failed to load Integriti module</div>
        <p className="text-sm text-muted-foreground">
          Make sure the Integriti module is running on port 3001
        </p>
      </div>
    )
  }))
);

const VigilApp = React.lazy(() => 
  import('vigil/App').catch(() => ({
    default: () => (
      <div className="p-8 text-center">
        <div className="text-red-500 mb-4">❌ Failed to load Vigil module</div>
        <p className="text-sm text-muted-foreground">
          Make sure the Vigil module is running on port 3002
        </p>
      </div>
    )
  }))
);

const ClarityApp = React.lazy(() => 
  import('clarity/App').catch(() => ({
    default: () => (
      <div className="p-8 text-center">
        <div className="text-red-500 mb-4">❌ Failed to load Clarity module</div>
        <p className="text-sm text-muted-foreground">
          Make sure the Clarity module is running on port 3003
        </p>
      </div>
    )
  }))
);

const WatchdogApp = React.lazy(() => 
  import('watchdog/App').catch(() => ({
    default: () => (
      <div className="p-8 text-center">
        <div className="text-red-500 mb-4">❌ Failed to load Watchdog module</div>
        <p className="text-sm text-muted-foreground">
          Make sure the Watchdog module is running on port 3004
        </p>
      </div>
    )
  }))
);

const CompanyApp = React.lazy(() => 
  import('company/App').catch(() => ({
    default: () => (
      <div className="p-8 text-center">
        <div className="text-red-500 mb-4">❌ Failed to load Company module</div>
        <p className="text-sm text-muted-foreground">
          Make sure the Company module is running on port 3005
        </p>
      </div>
    )
  }))
);

const FinanceApp = React.lazy(() => 
  import('finance/App').catch(() => ({
    default: () => (
      <div className="p-8 text-center">
        <div className="text-red-500 mb-4">❌ Failed to load Finance module</div>
        <p className="text-sm text-muted-foreground">
          Make sure the Finance module is running on port 3006
        </p>
      </div>
    )
  }))
);

function ModuleLoader({ children }: { children: React.ReactNode }) {
  return (
    <ErrorBoundary>
      <Suspense fallback={
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <div className="text-muted-foreground">Loading module...</div>
          </div>
        </div>
      }>
        {children}
      </Suspense>
    </ErrorBoundary>
  );
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
            path="/integriti/*" 
            element={
              <ModuleLoader>
                <IntegritiApp />
              </ModuleLoader>
            } 
          />
          <Route 
            path="/vigil/*" 
            element={
              <ModuleLoader>
                <VigilApp />
              </ModuleLoader>
            } 
          />
          <Route 
            path="/clarity/*" 
            element={
              <ModuleLoader>
                <ClarityApp />
              </ModuleLoader>
            } 
          />
          <Route 
            path="/watchdog/*" 
            element={
              <ModuleLoader>
                <WatchdogApp />
              </ModuleLoader>
            } 
          />
          <Route 
            path="/company/*" 
            element={
              <ModuleLoader>
                <CompanyApp />
              </ModuleLoader>
            } 
          />
          <Route 
            path="/finance/*" 
            element={
              <ModuleLoader>
                <FinanceApp />
              </ModuleLoader>
            } 
          />
        </Routes>
      </Layout>
    </Router>
  );
}