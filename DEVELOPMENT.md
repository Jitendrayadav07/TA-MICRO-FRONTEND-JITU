# 🛠️ Development Guide

This guide provides detailed information for developers working on the TrueArmor Microfrontend Architecture.

## 🏗️ Architecture Deep Dive

### Module Federation Configuration

Each module uses Webpack Module Federation with the following pattern:

```javascript
// Module exposes its main component
exposes: {
  './App': './App.jsx',
}

// Module can consume other modules
remotes: {
  shell: 'shell@http://localhost:3000/remoteEntry.js',
}

// Shared dependencies to avoid duplication
shared: {
  react: { singleton: true, requiredVersion: '^18.0.0' },
  'react-dom': { singleton: true, requiredVersion: '^18.0.0' },
  // ... other shared dependencies
}
```

### Shell Application

The shell application serves as the container and orchestrator:

- **Port**: 3000
- **Role**: Loads and orchestrates all microfrontend modules
- **Shared Dependencies**: Manages all UI libraries and shared components
- **Routing**: Handles navigation between modules

### Individual Modules

Each module is a complete, independent application:

- **Independent Development**: Can be developed separately
- **Independent Deployment**: Can be deployed to different servers
- **Technology Agnostic**: Can use different frameworks (currently React)
- **Shared Nothing**: No shared state or dependencies

## �� Development Workflow

### 1. Setting Up Development Environment

```bash
# Clone and setup
git clone <repository-url>
cd truearmor-microfrontend

# Install all dependencies
npm run install:all

# Start all modules
npm run dev
```

### 2. Working on a Single Module

```bash
# Start only the shell and the module you're working on
npm run dev:shell
npm run dev:integriti  # or any other module
```

### 3. Testing Module Integration

1. **Standalone Testing**: Visit the module's direct URL (e.g., http://localhost:3001)
2. **Integrated Testing**: Visit the shell URL (http://localhost:3000) and navigate to the module
3. **Error Testing**: Stop a module and verify error boundaries work

### 4. Hot Reloading

- **Module Changes**: Automatically reload when you modify module code
- **Shell Changes**: Automatically reload when you modify shell code
- **Shared Components**: Changes in shell components affect all modules

## 📁 Project Structure Explained

```
src/
├── shell/                    # Shell Application
│   ├── src/
│   │   ├── components/      # Shared UI components
│   │   │   ├── ui/         # Base UI components (buttons, cards, etc.)
│   │   │   ├── Layout.jsx  # Main layout component
│   │   │   └── ErrorBoundary.jsx
│   │   ├── pages/          # Shell-specific pages
│   │   ├── styles/         # Global styles
│   │   └── atoms/          # Atomic design components
│   ├── package.json        # Shell dependencies
│   └── webpack.config.js   # Module Federation config
├── integriti/              # Policy Management Module
│   ├── src/
│   │   ├── components/     # Module-specific components
│   │   └── pages/          # Module pages
│   ├── package.json        # Module dependencies
│   └── webpack.config.js   # Module Federation config
└── [other modules...]
```

## 🎨 UI Component System

### Shared Components (Shell)

The shell provides a comprehensive UI component library:

- **Base Components**: Buttons, inputs, cards, modals
- **Layout Components**: Headers, sidebars, navigation
- **Form Components**: Form fields, validation, submission
- **Data Display**: Tables, charts, lists

### Module-Specific Components

Each module can have its own components:

- **Business Logic Components**: Specific to module functionality
- **Custom UI Components**: Module-specific styling and behavior
- **Page Components**: Complete page layouts

### Styling Approach

- **Global Styles**: Managed by shell (Tailwind CSS)
- **Component Styles**: Scoped to individual components
- **Module Styles**: Module-specific overrides

## 🔄 Module Communication

### Event-Based Communication

```javascript
// Emit events from module
window.dispatchEvent(new CustomEvent('module-action', {
  detail: { action: 'user-updated', data: userData }
}));

// Listen for events in shell
window.addEventListener('module-action', (event) => {
  console.log('Module action:', event.detail);
});
```

### Props-Based Communication

```javascript
// Shell passes props to modules
<IntegritiApp 
  user={currentUser}
  onUserUpdate={handleUserUpdate}
/>
```

### API Communication

Each module can communicate with its own APIs:

```javascript
// Module-specific API calls
const response = await fetch('/api/integriti/policies');
```

## 🧪 Testing Strategy

### Unit Testing

Each module should have its own test suite:

```bash
# Test individual modules
cd src/integriti
npm test

# Test shell application
cd src/shell
npm test
```

### Integration Testing

Test module integration through the shell:

1. **Load Testing**: Verify all modules load correctly
2. **Navigation Testing**: Test routing between modules
3. **Error Testing**: Test error boundaries and fallbacks

### End-to-End Testing

Use tools like Cypress or Playwright to test the complete application:

```javascript
// Example Cypress test
describe('Microfrontend Integration', () => {
  it('should load all modules', () => {
    cy.visit('http://localhost:3000');
    cy.get('[data-testid="integriti-module"]').should('be.visible');
    cy.get('[data-testid="vigil-module"]').should('be.visible');
  });
});
```

## 🚀 Deployment Strategy

### Development Deployment

```bash
# Build all modules
npm run build:all

# Serve locally
npm run serve:all
```

### Production Deployment

1. **Build Modules**: Each module builds independently
2. **Deploy Modules**: Deploy to different servers/CDNs
3. **Update Shell**: Update module URLs in shell configuration
4. **Deploy Shell**: Deploy shell application

### CI/CD Pipeline

```yaml
# Example GitHub Actions workflow
name: Deploy Microfrontend
on:
  push:
    branches: [main]

jobs:
  build-modules:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Build Integriti
        run: cd src/integriti && npm run build
      - name: Build Vigil
        run: cd src/vigil && npm run build
      # ... other modules
      
  deploy-shell:
    needs: build-modules
    runs-on: ubuntu-latest
    steps:
      - name: Build Shell
        run: cd src/shell && npm run build
      - name: Deploy to Production
        run: # deployment steps
```

## 🐛 Debugging Guide

### Module Loading Issues

1. **Check Network Tab**: Verify module URLs are accessible
2. **Check Console**: Look for Module Federation errors
3. **Verify Ports**: Ensure modules are running on correct ports
4. **Check Dependencies**: Verify shared dependencies are compatible

### Common Error Messages

#### "Module not found"
- Check if the module is running
- Verify the module URL in webpack config
- Check if the module exposes the correct component

#### "Shared dependency conflict"
- Check package.json versions
- Verify singleton configuration
- Clear node_modules and reinstall

#### "CORS error"
- Add CORS headers to webpack dev server
- Check if modules are accessible from shell

### Debugging Tools

1. **Webpack Dev Tools**: Use webpack-bundle-analyzer
2. **Module Federation Dev Tools**: Browser extension for debugging
3. **Network Tab**: Monitor module loading
4. **Console Logs**: Check for errors and warnings

## 📚 Best Practices

### Module Development

1. **Keep Modules Independent**: Don't share code between modules
2. **Use Shared Components**: Leverage shell's component library
3. **Handle Errors Gracefully**: Implement proper error boundaries
4. **Optimize Bundle Size**: Keep modules lightweight
5. **Version Dependencies**: Pin shared dependency versions

### Shell Development

1. **Manage Shared Dependencies**: Keep shared dependencies up to date
2. **Provide Fallbacks**: Handle module loading failures
3. **Optimize Loading**: Implement lazy loading and code splitting
4. **Monitor Performance**: Track module loading times

### Code Organization

1. **Clear Separation**: Keep module code separate from shell code
2. **Consistent Naming**: Use consistent naming conventions
3. **Documentation**: Document module APIs and interfaces
4. **Type Safety**: Use TypeScript for better type safety

## 🔧 Troubleshooting

### Port Conflicts

```bash
# Check what's using ports
lsof -i :3000-3006

# Kill processes
npx kill-port 3000
npx kill-port 3001
```

### Dependency Issues

```bash
# Clean install
npm run clean
npm run install:all

# Check for version conflicts
npm ls
```

### Module Federation Issues

1. **Check webpack configs**: Ensure proper configuration
2. **Verify module names**: Check name consistency
3. **Check shared dependencies**: Verify singleton configuration
4. **Clear browser cache**: Hard refresh the page

## 📖 Additional Resources

- [Webpack Module Federation Documentation](https://webpack.js.org/concepts/module-federation/)
- [Microfrontend Architecture Patterns](https://micro-frontends.org/)
- [React Error Boundaries](https://reactjs.org/docs/error-boundaries.html)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Happy coding! 🚀**

This architecture enables teams to work independently while maintaining a cohesive user experience. Each module is a complete application that can be developed, tested, and deployed separately.
