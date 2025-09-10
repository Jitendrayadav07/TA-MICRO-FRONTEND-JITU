# TrueArmor Microfrontend Architecture

A **true microfrontend application** built with Webpack Module Federation, where each business module operates as an independent application that can be developed, tested, and deployed separately.

## 🏗️ Architecture Overview

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Shell App     │    │  Integriti      │    │     Vigil       │
│   (Port 3000)   │◄──►│  (Port 3001)    │    │  (Port 3002)    │
│                 │    │                 │    │                 │
│ • Layout        │    │ • Policy Mgmt   │    │ • Security      │
│ • Routing       │    │ • Compliance    │    │ • Monitoring    │
│ • Auth          │    │ • Assessments   │    │ • Alerts        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         ▲
         │ Module Federation
         ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│    Clarity      │    │    Watchdog     │    │    Company      │
│  (Port 3003)    │    │  (Port 3004)    │    │  (Port 3005)    │
│                 │    │                 │    │                 │
│ • Analytics     │    │ • System Mon    │    │ • HR Mgmt       │
│ • BI Reports    │    │ • Performance   │    │ • Org Chart     │
│ • Data Viz      │    │ • Metrics       │    │ • Assets        │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## ✅ True Microfrontend Compliance

| Principle | Status | Implementation |
|-----------|--------|----------------|
| **Independent Development** | ✅ | Each module has its own codebase, dependencies, and team ownership |
| **Independent Deployment** | ✅ | Modules can be deployed separately without affecting others |
| **Runtime Integration** | ✅ | Shell app loads modules dynamically via Module Federation |
| **Technology Diversity** | ✅ | Each module can use different versions/libraries |
| **Failure Isolation** | ✅ | Module failures don't crash the entire application |
| **Shared Nothing** | ✅ | No shared state except via explicit contracts |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### 1. Install Dependencies
```bash
# Install root dependencies and all module dependencies
npm run install:all
```

### 2. Development Mode

**Option A: Start All Modules (Recommended)**
```bash
# Terminal 1 - Shell App
npm run start:shell

# Terminal 2 - Integriti Module  
npm run start:integriti

# Terminal 3 - Vigil Module
npm run start:vigil

# Terminal 4 - Clarity Module
npm run start:clarity

# Terminal 5 - Watchdog Module
npm run start:watchdog

# Terminal 6 - Company Module
npm run start:company

# Terminal 7 - Finance Module
npm run start:finance
```

**Option B: Start Individual Modules**
```bash
# Start only shell + specific modules you're working on
npm run start:shell
npm run start:integriti
```

### 3. Access the Application
- **Shell Application**: http://localhost:3000
- **Integriti Module**: http://localhost:3001 (standalone)
- **Vigil Module**: http://localhost:3002 (standalone)
- **Clarity Module**: http://localhost:3003 (standalone)
- **Watchdog Module**: http://localhost:3004 (standalone)
- **Company Module**: http://localhost:3005 (standalone)
- **Finance Module**: http://localhost:3006 (standalone)

## 📁 Project Structure

```
├── shell/              # Shell Container App (Port 3000)
│   ├── src/           # Shell-specific components
│   ├── webpack.config.js
│   └── package.json   # Shell dependencies only
│
├── integriti/         # Policy Management Module (Port 3001)
│   ├── App.jsx        # Module entry point
│   ├── webpack.config.js
│   └── package.json   # Module-specific dependencies
│
├── vigil/             # Security Monitoring Module (Port 3002)
├── clarity/           # Analytics Module (Port 3003)
├── watchdog/          # System Monitoring Module (Port 3004)
├── company/           # Company Management Module (Port 3005)
├── finance/           # Finance Module (Port 3006)
│
└── package.json       # Root workspace configuration only
```

## 🏛️ Architecture Principles

### 1. **Independent Development**
- Each module is a complete React application
- Teams can work independently without coordination
- Different technology stacks per module allowed

### 2. **Runtime Integration**
- Shell app loads modules via Webpack Module Federation
- No build-time dependencies between modules
- Dynamic loading with error boundaries

### 3. **Deployment Independence**
- Each module deploys to its own infrastructure
- Shell app updates module URLs without redeployment
- Rolling updates and rollbacks per module

### 4. **Failure Isolation**
- Module crashes don't affect other modules
- Graceful degradation with fallback UI
- Error boundaries prevent cascade failures

## 🔧 Development Workflow

### Adding a New Module

1. **Create Module Directory**
```bash
mkdir new-module
cd new-module
npm init -y
```

2. **Setup Webpack Config**
```javascript
// webpack.config.js
const ModuleFederationPlugin = require('@module-federation/webpack');

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'newModule',
      filename: 'remoteEntry.js',
      exposes: {
        './App': './App.jsx',
      },
      // ... shared dependencies
    }),
  ],
};
```

3. **Update Shell Configuration**
```javascript
// shell/webpack.config.js - Add to remotes
remotes: {
  newModule: 'newModule@http://localhost:3007/remoteEntry.js',
}
```

4. **Add Route to Shell**
```javascript
// shell/App.jsx
const NewModuleApp = React.lazy(() => import('newModule/App'));
```

### Module Development Guidelines

1. **Independence**: Each module should be runnable standalone
2. **Error Handling**: Implement proper error boundaries
3. **Shared Dependencies**: Use shared React, React-DOM, React-Router
4. **State Management**: No shared state between modules
5. **Styling**: Module-specific styles with scoped CSS

## 🚦 Production Deployment

### Build All Modules
```bash
npm run build:all
```

### Deploy Strategy
1. **Module Deployment**: Deploy each module to separate servers/CDNs
2. **Shell Configuration**: Update shell with new module URLs
3. **Health Checks**: Verify module availability before routing traffic
4. **Rollback**: Independent rollback per module

## 🔍 Monitoring & Debugging

### Module Health Check
Each module exposes health endpoints for monitoring:
- `http://localhost:3001/health` - Integriti
- `http://localhost:3002/health` - Vigil
- etc.

### Error Tracking
- Module errors are isolated and reported individually
- Shell app tracks module loading failures
- Graceful fallbacks for failed modules

## 📚 Resources

- [Webpack Module Federation Docs](https://webpack.js.org/concepts/module-federation/)
- [Microfrontend Architecture Patterns](https://micro-frontends.org/)
- [Module Federation Examples](https://github.com/module-federation/module-federation-examples)

---

**This is a true microfrontend architecture** - each module is independently developed, deployed, and maintained by separate teams while providing a unified user experience through the shell application.