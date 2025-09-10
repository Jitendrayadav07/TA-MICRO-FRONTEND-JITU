import React from 'react';
import Navbar from './Navbar';
import ModuleSelector from './ModuleSelector';
import MainSidebar from './MainSidebar';
import Header from './Header';
import ErrorBoundary from './ErrorBoundary';

interface LayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Top Navbar */}
      <Navbar />
      
      {/* Main Layout Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Module Selector */}
        <ModuleSelector />
        
        {/* Main Sidebar */}
        <MainSidebar />
        
        {/* Main Content */}
        <div className="flex flex-1 flex-col overflow-hidden bg-white">
          {/* Page Header */}
          <Header />
          
          {/* Page Content */}
          <main className="flex-1 overflow-y-auto bg-gray-50">
            <div className="p-6">
              <ErrorBoundary>
                {children}
              </ErrorBoundary>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default Layout;