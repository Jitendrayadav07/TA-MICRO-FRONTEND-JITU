import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './src/components/Layout';
import Home from './src/pages/Home';
import ErrorBoundary from './src/components/ErrorBoundary';

// Dynamic imports for microfrontend modules
const IntegritiModule = React.lazy(() => import('integriti/App'));
const VigilModule = React.lazy(() => import('vigil/App'));
const ClarityModule = React.lazy(() => import('clarity/App'));
const WatchdogModule = React.lazy(() => import('watchdog/App'));
const CompanyModule = React.lazy(() => import('company/App'));
const FinanceModule = React.lazy(() => import('finance/App'));

// Loading component
const ModuleLoader = ({ children }) => (
  <div className="flex items-center justify-center h-64">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
      <p className="text-gray-600">Loading module...</p>
    </div>
  </div>
);

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route 
          path="/integriti/*" 
          element={
            <ErrorBoundary>
              <Suspense fallback={<ModuleLoader />}>
                <IntegritiModule />
              </Suspense>
            </ErrorBoundary>
          } 
        />
        <Route 
          path="/vigil/*" 
          element={
            <ErrorBoundary>
              <Suspense fallback={<ModuleLoader />}>
                <VigilModule />
              </Suspense>
            </ErrorBoundary>
          } 
        />
        <Route 
          path="/clarity/*" 
          element={
            <ErrorBoundary>
              <Suspense fallback={<ModuleLoader />}>
                <ClarityModule />
              </Suspense>
            </ErrorBoundary>
          } 
        />
        <Route 
          path="/watchdog/*" 
          element={
            <ErrorBoundary>
              <Suspense fallback={<ModuleLoader />}>
                <WatchdogModule />
              </Suspense>
            </ErrorBoundary>
          } 
        />
        <Route 
          path="/company/*" 
          element={
            <ErrorBoundary>
              <Suspense fallback={<ModuleLoader />}>
                <CompanyModule />
              </Suspense>
            </ErrorBoundary>
          } 
        />
        <Route 
          path="/finance/*" 
          element={
            <ErrorBoundary>
              <Suspense fallback={<ModuleLoader />}>
                <FinanceModule />
              </Suspense>
            </ErrorBoundary>
          } 
        />
      </Routes>
    </Layout>
  );
}
