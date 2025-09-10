# Integriti Module Architecture

## 🏗️ Separation of Concerns

This document outlines the improved architecture of the Integriti module with proper separation of concerns.

## 📁 Directory Structure

```
src/integriti/
├── App.jsx                          # Main application component
├── index.js                         # Module entry point
├── package.json                     # Module dependencies
├── webpack.config.js                # Module Federation config
└── src/
    ├── components/                  # Reusable UI components
    │   ├── ModuleHeader.jsx         # Module header component
    │   ├── LoadingSpinner.jsx       # Loading state component
    │   └── PolicyGeneratorForm.jsx  # Policy form component
    ├── pages/                       # Page components
    │   ├── Dashboard.jsx            # Dashboard page
    │   ├── PolicyVault.jsx          # Policy vault page
    │   ├── ComplianceAssessment.jsx # Assessment page
    │   ├── InternalAudit.jsx        # Audit page
    │   └── UserManagement.jsx       # User management page
    ├── services/                    # Business logic services
    │   ├── atomsService.js          # Shell atoms management
    │   └── pageInfoService.js       # Page information logic
    ├── hooks/                       # Custom React hooks
    │   ├── useAtoms.js              # Atoms loading hook
    │   ├── usePageInfo.js           # Page info hook
    │   └── index.js                 # Hooks barrel export
    ├── constants/                   # Application constants
    │   └── index.js                 # Module constants
    ├── utils/                       # Utility functions
    └── types/                       # TypeScript type definitions
```

## 🔧 Architecture Layers

### 1. **Presentation Layer** (`components/`, `pages/`)
- **Components**: Reusable UI components
- **Pages**: Complete page layouts and business logic
- **Responsibility**: User interface and user interactions

### 2. **Business Logic Layer** (`services/`)
- **AtomsService**: Manages shell atoms loading and state
- **PageInfoService**: Handles page information and routing logic
- **Responsibility**: Business rules and data management

### 3. **State Management Layer** (`hooks/`)
- **useAtoms**: Custom hook for atoms state management
- **usePageInfo**: Custom hook for page information
- **Responsibility**: State management and side effects

### 4. **Configuration Layer** (`constants/`)
- **Module constants**: Application-wide constants
- **Configuration**: Static configuration values
- **Responsibility**: Application configuration

## 🎯 Key Improvements

### **Before (Monolithic App.jsx)**
```javascript
// ❌ Everything in one file
function App() {
  const [atoms, setAtoms] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Atoms loading logic
  useEffect(() => {
    // 20+ lines of atoms loading
  }, []);
  
  // Page info logic
  const getPageInfo = () => {
    // 30+ lines of page info logic
  };
  
  // Inline route components
  // 100+ lines of inline JSX
}
```

### **After (Separated Concerns)**
```javascript
// ✅ Clean, focused App.jsx
function App() {
  const { atoms, loading, error } = useAtoms();
  const { title, subtitle } = usePageInfo();
  
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorState />;
  
  return (
    <div className="integriti-module">
      <ModuleHeader title={title} subtitle={subtitle} />
      <Routes>
        {/* Clean route definitions */}
      </Routes>
    </div>
  );
}
```

## 🔄 Data Flow

1. **App.jsx** orchestrates the application
2. **Hooks** manage state and side effects
3. **Services** handle business logic
4. **Components** render UI based on state
5. **Pages** combine components for complete functionality

## 🧪 Benefits

### **Maintainability**
- Each file has a single responsibility
- Easy to locate and modify specific functionality
- Clear separation between UI and business logic

### **Testability**
- Services can be unit tested independently
- Hooks can be tested in isolation
- Components can be tested with mock data

### **Reusability**
- Components can be reused across pages
- Services can be shared between modules
- Hooks can be reused in different contexts

### **Scalability**
- Easy to add new pages and components
- Simple to extend business logic
- Clear patterns for new developers

## 🚀 Usage Examples

### **Using Custom Hooks**
```javascript
import { useAtoms, usePageInfo } from './src/hooks';

function MyComponent() {
  const { atoms, loading } = useAtoms();
  const { title, subtitle } = usePageInfo();
  
  // Component logic
}
```

### **Using Services**
```javascript
import { atomsService, pageInfoService } from './src/services';

// Load atoms
const atoms = await atomsService.loadAtoms();

// Get page info
const pageInfo = pageInfoService.getPageInfo('/integriti/dashboard');
```

### **Adding New Pages**
1. Create page component in `src/pages/`
2. Add route in `App.jsx`
3. Add page info in `pageInfoService.js`
4. Import and use in routes

## 📝 Best Practices

1. **Single Responsibility**: Each file should have one clear purpose
2. **Dependency Injection**: Pass dependencies as props
3. **Error Boundaries**: Handle errors gracefully
4. **Loading States**: Show appropriate loading indicators
5. **Consistent Naming**: Use clear, descriptive names
6. **Documentation**: Document complex business logic
7. **Testing**: Write tests for services and hooks

This architecture provides a solid foundation for maintainable, scalable, and testable micro frontend modules.
