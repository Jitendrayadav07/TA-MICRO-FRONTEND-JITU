# 🎯 Shared Components Architecture

This document outlines the shared components and services available across all micro frontends in the TrueArmor platform.

## 📁 Shared Components Location

All shared components are located in the **Shell Application** and exported through Module Federation:

```
src/shell/src/
├── components/              # Shared UI components
│   ├── ModuleHeader.jsx     # Consistent module headers
│   └── LoadingSpinner.jsx   # Loading states
├── services/                # Shared business logic
│   └── pageInfoService.js   # Page information management
├── hooks/                   # Shared React hooks
│   ├── useAtoms.js          # Atoms loading hook
│   └── usePageInfo.js       # Page info hook
└── atoms/                   # Atomic design components
    ├── button.tsx
    ├── card.tsx
    ├── input.tsx
    └── ... (all UI components)
```

## 🔧 Available Shared Components

### **ModuleHeader**
Consistent header component for all modules.

```javascript
import { ModuleHeader } from 'shell/atoms';

<ModuleHeader
  title="Module Title"
  subtitle="Module Description"
  status="Active"
  onSettingsClick={handleSettingsClick}
/>
```

**Props:**
- `title` (string): Module title
- `subtitle` (string): Module description
- `status` (string): Status badge text
- `onSettingsClick` (function): Settings button handler

### **LoadingSpinner**
Consistent loading state component.

```javascript
import { LoadingSpinner } from 'shell/atoms';

<LoadingSpinner message="Loading..." />
```

**Props:**
- `message` (string): Loading message text

## 🛠️ Available Shared Services

### **pageInfoService**
Centralized page information management for all modules.

```javascript
import { pageInfoService } from 'shell/atoms';

// Get page info for any module
const pageInfo = pageInfoService.getPageInfo('/integriti/dashboard', 'integriti');
const isDashboard = pageInfoService.isDashboardPage('/vigil', 'vigil');
```

**Methods:**
- `getPageInfo(pathname, moduleName)`: Get complete page info
- `isDashboardPage(pathname, moduleName)`: Check if dashboard page
- `getPageTitle(pathname, moduleName)`: Get page title only
- `getPageSubtitle(pathname, moduleName)`: Get page subtitle only

**Supported Modules:**
- `integriti` - Policy Management
- `vigil` - Security Monitoring
- `clarity` - Data Analytics
- `watchdog` - System Monitoring
- `company` - Company Management
- `finance` - Financial Management

## 🎣 Available Shared Hooks

### **useAtoms**
Hook for loading shell atoms and shared components.

```javascript
import { useAtoms } from 'shell/atoms';

function MyComponent() {
  const { atoms, loading, error } = useAtoms();
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState />;
  
  const { ModuleHeader, Card } = atoms;
  // Use components...
}
```

**Returns:**
- `atoms`: All shared components and services
- `loading`: Loading state boolean
- `error`: Error state object

### **usePageInfo**
Hook for managing page information.

```javascript
import { usePageInfo } from 'shell/atoms';

function MyComponent() {
  const { atoms } = useAtoms();
  const { title, subtitle, isDashboard } = usePageInfo(atoms, 'integriti');
  
  return <ModuleHeader title={title} subtitle={subtitle} />;
}
```

**Parameters:**
- `atoms`: Atoms object from useAtoms
- `moduleName`: Name of the current module

**Returns:**
- `title`: Page title
- `subtitle`: Page subtitle
- `isDashboard`: Whether it's a dashboard page
- `pathname`: Current pathname

## 🚀 Usage in Micro Frontends

### **Basic Module Setup**
```javascript
import React from 'react';
import { Routes, Route } from 'react-router-dom';

function App() {
  // Load shared components
  const [atoms, setAtoms] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  
  React.useEffect(() => {
    const loadAtoms = async () => {
      const atomsModule = await import('shell/atoms');
      setAtoms(atomsModule);
      setLoading(false);
    };
    loadAtoms();
  }, []);

  if (loading) return <div>Loading...</div>;
  
  const { ModuleHeader, usePageInfo } = atoms;
  const { title, subtitle } = usePageInfo(atoms, 'your-module-name');

  return (
    <div className="your-module">
      <ModuleHeader title={title} subtitle={subtitle} status="Active" />
      <Routes>
        {/* Your routes */}
      </Routes>
    </div>
  );
}
```

### **Using Shared UI Components**
```javascript
// In any micro frontend
const { Card, CardHeader, CardContent, Button, Input } = atoms;

return (
  <Card>
    <CardHeader>
      <h3>Your Content</h3>
    </CardHeader>
    <CardContent>
      <Input placeholder="Enter text..." />
      <Button>Submit</Button>
    </CardContent>
  </Card>
);
```

## 🎨 Benefits

### **Consistency**
- ✅ Uniform UI across all modules
- ✅ Consistent loading states
- ✅ Standardized page headers

### **Maintainability**
- ✅ Single source of truth for components
- ✅ Easy to update across all modules
- ✅ Centralized business logic

### **Developer Experience**
- ✅ Reusable components and hooks
- ✅ Type-safe imports
- ✅ Clear documentation

### **Performance**
- ✅ Shared dependencies reduce bundle size
- ✅ Lazy loading of components
- ✅ Optimized re-renders

## 📝 Best Practices

1. **Always use shared components** when available
2. **Import from 'shell/atoms'** for consistency
3. **Handle loading and error states** properly
4. **Use the pageInfoService** for page information
5. **Follow the established patterns** for new modules

## 🔄 Adding New Shared Components

1. **Create component** in `src/shell/src/components/`
2. **Export from atoms** in `src/shell/src/atoms/index.ts`
3. **Update documentation** in this file
4. **Test across modules** to ensure compatibility

This shared architecture ensures consistency, maintainability, and excellent developer experience across all micro frontends! 🎉
