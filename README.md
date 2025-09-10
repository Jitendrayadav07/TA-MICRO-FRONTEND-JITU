# 🚀 TrueArmor Microfrontend Architecture

A **true microfrontend architecture** built with Webpack Module Federation, featuring independent modules that can be developed, deployed, and scaled separately.

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Shell Application                        │
│                     (Port 3000)                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Module Federation                      │   │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐  │   │
│  │  │Integriti│ │  Vigil  │ │ Clarity │ │Watchdog │  │   │
│  │  │  :3001  │ │  :3002  │ │  :3003  │ │  :3004  │  │   │
│  │  └─────────┘ └─────────┘ └─────────┘ └─────────┘  │   │
│  │  ┌─────────┐ ┌─────────┐                           │   │
│  │  │ Company │ │ Finance │                           │   │
│  │  │  :3005  │ │  :3006  │                           │   │
│  │  └─────────┘ └─────────┘                           │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## ✨ Features

- **🔄 True Microfrontend Architecture**: Each module is independently deployable
- **⚡ Module Federation**: Runtime integration with Webpack 5
- **🛡️ Failure Isolation**: Module failures don't crash the entire application
- **🎨 Shared Design System**: Consistent UI components across modules
- **🔧 Independent Development**: Each team can work on modules separately
- **📦 Technology Agnostic**: Modules can use different frameworks (currently React)
- **🚀 Hot Reloading**: Development experience with instant updates

## 📋 Prerequisites

- **Node.js 18+** (recommended: 18.17.0 or higher)
- **npm 8+** or **yarn**
- **Git**

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd truearmor-microfrontend

# Install all dependencies
npm run install:all

# Start all modules
npm run dev
```

### Option 2: Manual Setup

```bash
# Install workspace dependencies
npm install

# Install shell dependencies
npm run install:shell

# Install all module dependencies
npm run install:modules

# Start all services (7 terminals needed)
npm run dev:shell    # Terminal 1: Shell (Port 3000)
npm run dev:integriti # Terminal 2: Integriti (Port 3001)
npm run dev:vigil    # Terminal 3: Vigil (Port 3002)
npm run dev:clarity  # Terminal 4: Clarity (Port 3003)
npm run dev:watchdog # Terminal 5: Watchdog (Port 3004)
npm run dev:company  # Terminal 6: Company (Port 3005)
npm run dev:finance  # Terminal 7: Finance (Port 3006)
```

## 🌐 Access Points

| Service | URL | Description |
|---------|-----|-------------|
| **Main Application** | http://localhost:3000 | Shell application with all modules |
| **Integriti** | http://localhost:3001 | Policy Management & Compliance |
| **Vigil** | http://localhost:3002 | Security Monitoring & Threat Detection |
| **Clarity** | http://localhost:3003 | Data Analytics & Reporting |
| **Watchdog** | http://localhost:3004 | System Monitoring & Alerting |
| **Company** | http://localhost:3005 | Company Management & Directory |
| **Finance** | http://localhost:3006 | Financial Management & Accounting |

## 🏗️ Project Structure

```
truearmor-microfrontend/
├── package.json                 # Workspace configuration
├── README.md                   # This file
├── src/
│   ├── shell/                  # Shell Application (Port 3000)
│   │   ├── src/
│   │   │   ├── components/     # Shared UI components
│   │   │   ├── pages/         # Shell pages
│   │   │   └── styles/        # Global styles
│   │   ├── package.json       # Shell dependencies
│   │   └── webpack.config.js  # Module Federation config
│   ├── integriti/             # Policy Management Module (Port 3001)
│   │   ├── src/
│   │   ├── package.json
│   │   └── webpack.config.js
│   ├── vigil/                 # Security Module (Port 3002)
│   ├── clarity/               # Analytics Module (Port 3003)
│   ├── watchdog/              # Monitoring Module (Port 3004)
│   ├── company/               # Company Module (Port 3005)
│   └── finance/               # Finance Module (Port 3006)
```

## 🛠️ Development Workflow

### Working on Individual Modules

1. **Start only the modules you need:**
   ```bash
   # Always start the shell first
   npm run dev:shell
   
   # Start specific modules you're working on
   npm run dev:integriti
   npm run dev:vigil
   ```

2. **Test modules independently:**
   - Visit individual module URLs to test standalone
   - Visit shell URL to test integration

3. **Module hot reloading:**
   - Changes to module code will hot reload
   - Shell app automatically picks up changes

### Adding New Features

1. **Module-specific features**: Work directly in the module directory
2. **Shell features**: Work in `/src/shell/src/` directory
3. **Shared components**: Add to shell's component library

## 🔧 Available Scripts

### Workspace Scripts
```bash
npm run dev              # Start all modules concurrently
npm run install:all      # Install all dependencies
npm run build:all        # Build all modules
npm run clean            # Clean all node_modules and dist folders
```

### Individual Module Scripts
```bash
npm run dev:shell        # Start shell application
npm run dev:integriti    # Start integriti module
npm run dev:vigil        # Start vigil module
npm run dev:clarity      # Start clarity module
npm run dev:watchdog     # Start watchdog module
npm run dev:company      # Start company module
npm run dev:finance      # Start finance module
```

### Build Scripts
```bash
npm run build:shell      # Build shell application
npm run build:integriti  # Build integriti module
npm run build:vigil      # Build vigil module
# ... and so on for each module
```

## 🏗️ Microfrontend Principles

This architecture follows all microfrontend best practices:

### ✅ Independent Development
- Each module has its own directory and package.json
- Teams can work on modules independently
- No shared source code between modules

### ✅ Independent Deployment
- Each module can be deployed separately
- Module Federation enables runtime integration
- No build dependencies between modules

### ✅ Technology Agnostic
- Modules can use different frameworks
- Currently React, but can be extended to Vue, Angular, etc.
- Shared dependencies managed by shell

### ✅ Shared Nothing Architecture
- No shared state between modules
- Each module manages its own data
- Communication through events or APIs

### ✅ Failure Isolation
- Module failures don't crash the shell
- Error boundaries handle module errors gracefully
- Graceful degradation when modules are unavailable

### ✅ Runtime Integration
- Modules loaded dynamically at runtime
- No build-time dependencies
- Hot swapping of modules possible

## 🔍 Troubleshooting

### Common Issues

#### Ports Already in Use
```bash
# Check what's running on ports
lsof -i :3000-3006

# Kill processes if needed
npx kill-port 3000
npx kill-port 3001
# ... etc
```

#### Module Failed to Load
1. Ensure the module is running on the correct port
2. Check browser console for detailed error messages
3. Verify webpack config in the module directory
4. Clear browser cache

#### Dependencies Issues
```bash
# Clean install all dependencies
npm run clean
npm run install:all
```

### Development Tips

1. **Start modules incrementally**: Start shell + 1 module first, then add others
2. **Use browser dev tools**: Check Network tab for module loading
3. **Module Federation debugging**: Enable webpack dev server logging
4. **Independent testing**: Test each module standalone first

## 🚀 Production Deployment

### Building for Production

```bash
# Build all modules
npm run build:all

# Or build individually
npm run build:shell
npm run build:integriti
# ... etc
```

### Deployment Strategy

1. **Shell Application**: Deploy to your main domain
2. **Individual Modules**: Deploy to subdomains or CDN
3. **Module Federation**: Update remote URLs in production configs

### Environment Configuration

Update webpack configurations for production:
- Change `localhost` URLs to production domains
- Enable production optimizations
- Configure CDN URLs for modules

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Work on your module**: Make changes in the appropriate module directory
4. **Test thoroughly**: Ensure your module works both standalone and integrated
5. **Commit changes**: `git commit -m 'Add amazing feature'`
6. **Push to branch**: `git push origin feature/amazing-feature`
7. **Open a Pull Request**

## 📚 Module Documentation

### Integriti Module
- **Purpose**: Policy Management & Compliance
- **Port**: 3001
- **Dependencies**: Formik, Yup
- **Features**: Policy generator, compliance tracking, audit management

### Vigil Module
- **Purpose**: Security Monitoring & Threat Detection
- **Port**: 3002
- **Dependencies**: Recharts
- **Features**: Security dashboards, threat analysis, monitoring alerts

### Clarity Module
- **Purpose**: Data Analytics & Reporting
- **Port**: 3003
- **Dependencies**: Recharts
- **Features**: Data visualization, custom reports, analytics

### Watchdog Module
- **Purpose**: System Monitoring & Alerting
- **Port**: 3004
- **Dependencies**: None
- **Features**: System health monitoring, alert management

### Company Module
- **Purpose**: Company Management & Directory
- **Port**: 3005
- **Dependencies**: None
- **Features**: Employee directory, company information

### Finance Module
- **Purpose**: Financial Management & Accounting
- **Port**: 3006
- **Dependencies**: Recharts
- **Features**: Financial dashboards, accounting tools

## 🎯 Next Steps

1. **Explore the codebase**: Check individual module directories
2. **Modify a module**: Make changes to see hot reloading in action
3. **Add new routes**: Add new pages to any module
4. **Test error boundaries**: Stop a module to see graceful degradation
5. **Deploy modules**: Each module can be deployed independently

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Webpack Module Federation](https://webpack.js.org/concepts/module-federation/)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)

---

**🎉 You now have a fully functional true microfrontend architecture!**

Each module operates independently while being orchestrated by the shell application through Webpack Module Federation. This architecture enables teams to work independently while maintaining a cohesive user experience.
