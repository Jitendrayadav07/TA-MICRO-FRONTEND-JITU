# 🚀 TrueArmor Microfrontend Setup Guide

This guide will help you set up and run the complete **true microfrontend architecture** locally.

## ✅ Prerequisites

- **Node.js 18+** (recommended: 18.17.0 or higher)
- **npm** or **yarn**
- **Git**

## 🏗️ Architecture Overview

```
Shell App (3000) ←→ Module Federation ←→ All Modules (3001-3006)
```

- **Shell App**: Container application that loads modules dynamically
- **6 Independent Modules**: Each runs on its own port and can be deployed separately
- **Runtime Integration**: Modules are loaded dynamically via Webpack Module Federation
- **No Build Dependencies**: Modules are loosely coupled and independently deployable

## 📋 Quick Start (Option 1: Automated)

### 1. Make the startup script executable
```bash
chmod +x start-dev.sh
```

### 2. Run the automated startup script
```bash
./start-dev.sh
```

This script will:
- Install dependencies for all modules
- Start all 6 modules + shell app
- Display all running URLs

### 3. Access the application
Open http://localhost:3000 in your browser

---

## 🔧 Manual Setup (Option 2: Step by Step)

### 1. Install Dependencies

#### Root workspace dependencies
```bash
npm install
```

#### Install all module dependencies
```bash
npm run install:all
```

Or install manually:
```bash
# Shell App
cd shell && npm install && cd ..

# All Modules
cd integriti && npm install && cd ..
cd vigil && npm install && cd ..
cd clarity && npm install && cd ..
cd watchdog && npm install && cd ..
cd company && npm install && cd ..
cd finance && npm install && cd ..
```

### 2. Start All Services

**You need 7 terminal windows/tabs:**

#### Terminal 1: Shell App (Main Container)
```bash
cd shell
npm start
# Runs on http://localhost:3000
```

#### Terminal 2: Integriti Module
```bash
cd integriti
npm start
# Runs on http://localhost:3001
```

#### Terminal 3: Vigil Module
```bash
cd vigil
npm start
# Runs on http://localhost:3002
```

#### Terminal 4: Clarity Module
```bash
cd clarity
npm start
# Runs on http://localhost:3003
```

#### Terminal 5: Watchdog Module
```bash
cd watchdog
npm start
# Runs on http://localhost:3004
```

#### Terminal 6: Company Module
```bash
cd company
npm start
# Runs on http://localhost:3005
```

#### Terminal 7: Finance Module
```bash
cd finance
npm start
# Runs on http://localhost:3006
```

### 3. Access the Application

**Main Application**: http://localhost:3000

**Individual Modules** (for standalone testing):
- Integriti: http://localhost:3001
- Vigil: http://localhost:3002
- Clarity: http://localhost:3003
- Watchdog: http://localhost:3004
- Company: http://localhost:3005
- Finance: http://localhost:3006

## 🎯 Development Workflow

### Working on Individual Modules

1. **Start only the modules you need:**
   ```bash
   # Always start the shell
   cd shell && npm start &
   
   # Start only the module you're working on
   cd integriti && npm start &
   ```

2. **Test module independently:**
   - Visit http://localhost:3001 to test Integriti standalone
   - Visit http://localhost:3000/integriti to test within shell

3. **Module hot reloading:**
   - Changes to module code will hot reload
   - Shell app will automatically pick up changes

### Adding New Features

1. **Module-specific features**: Work directly in the module directory
2. **Shell features**: Work in the `/shell/src/` directory
3. **Shared components**: Each module manages its own components

## 🔍 Troubleshooting

### Common Issues

#### Ports Already in Use
```bash
# Check what's running on ports
lsof -i :3000
lsof -i :3001

# Kill processes if needed
npx kill-port 3000
npx kill-port 3001
```

#### Module Failed to Load
1. Ensure the module is running on the correct port
2. Check browser console for detailed error messages
3. Verify webpack config in the module directory
4. Clear browser cache

#### Dependencies Issues
```bash
# Clean install all dependencies
rm -rf node_modules package-lock.json
rm -rf shell/node_modules shell/package-lock.json
rm -rf integriti/node_modules integriti/package-lock.json
# ... repeat for all modules

npm run install:all
```

### Development Tips

1. **Start modules incrementally**: Start shell + 1 module first, then add others
2. **Use browser dev tools**: Check Network tab for module loading
3. **Module Federation debugging**: Enable webpack dev server logging
4. **Independent testing**: Test each module standalone first

## ✅ Verification Checklist

After setup, verify these work:

- [ ] Shell app loads at http://localhost:3000
- [ ] All 6 module links in sidebar work
- [ ] Each module displays its own content
- [ ] Error boundaries work (stop a module and check error display)
- [ ] Hot reloading works when editing module code
- [ ] Each module works standalone on its port

## 🏗️ Architecture Verification

Confirm true microfrontend architecture:

- [ ] **Independent Development**: Each module in separate directory ✅
- [ ] **Independent Deployment**: Each module has own package.json ✅
- [ ] **Runtime Integration**: Modules loaded via Module Federation ✅
- [ ] **Technology Agnostic**: Each module can use different tech ✅
- [ ] **Failure Isolation**: Module failures don't crash shell ✅
- [ ] **Shared Nothing**: No shared state between modules ✅

## 📚 Next Steps

1. **Explore the codebase**: Check `/shell/` and individual module directories
2. **Modify a module**: Make changes to see hot reloading in action
3. **Add new routes**: Add new pages to any module
4. **Test error boundaries**: Stop a module to see graceful degradation
5. **Deploy modules**: Each module can be deployed independently

---

**🎉 You now have a fully functional true microfrontend architecture running locally!**

Each module operates independently while being orchestrated by the shell application through Webpack Module Federation.