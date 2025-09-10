import React from 'react';

function Home() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl mb-4">Welcome to Shell App</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          This is the main container application that orchestrates microfrontends. 
          Each business module runs independently and can be developed and deployed separately.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="p-6 border border-border rounded-lg">
          <h3 className="text-lg mb-2">Shell App Features</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• Container for microfrontends</li>
            <li>• Shared routing and navigation</li>
            <li>• Dynamic module loading</li>
            <li>• Shared dependencies management</li>
          </ul>
        </div>

        <div className="p-6 border border-border rounded-lg">
          <h3 className="text-lg mb-2">Available Modules</h3>
          <ul className="text-sm text-muted-foreground space-y-2">
            <li>• <strong>Integriti</strong> - Business intelligence module</li>
            <li>• <em>Vigil</em> - Coming soon</li>
            <li>• <em>Clarity</em> - Coming soon</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home;