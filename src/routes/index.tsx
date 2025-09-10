import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';

// Lazy load the Integriti module
const IntegritiApp = lazy(() => 
  import('../modules/IntegritiModule').catch((error) => {
    console.error('Failed to load Integriti module:', error);
    return {
      default: () => (
        <div className="p-8 text-center text-destructive">
          <h3 className="text-lg mb-2">Failed to load Integriti module</h3>
          <p className="text-sm text-muted-foreground">
            The module might be unavailable or there's a network issue.
          </p>
        </div>
      )
    };
  })
);

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route 
        path="/integriti/*" 
        element={
          <Suspense fallback={
            <div className="flex items-center justify-center h-64">
              <div className="text-muted-foreground">Loading Integriti...</div>
            </div>
          }>
            <IntegritiApp />
          </Suspense>
        } 
      />
    </Routes>
  );
}