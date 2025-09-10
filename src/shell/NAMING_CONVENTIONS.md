# 📝 Naming Conventions - Shell Atoms

This document outlines the naming conventions used in the shell's atoms directory and provides clear guidelines for future development.

## 🎯 **Current Clean Structure**

After cleanup, the shell atoms directory now follows proper naming conventions:

```
src/shell/src/atoms/
├── index.ts              # Main export file
├── utils.ts              # Utility functions
├── button.tsx            # Button component
├── card.tsx              # Card components
├── input.tsx             # Input component
├── label.tsx             # Label component
├── textarea.tsx          # Textarea component
├── badge.tsx             # Badge component
└── select.tsx            # Select components
```

## 📋 **Naming Convention Rules**

### **1. File Naming**
- **Components**: `kebab-case.tsx` (e.g., `button.tsx`, `card.tsx`)
- **Utilities**: `camelCase.ts` (e.g., `utils.ts`)
- **Index files**: `index.ts` (always lowercase)
- **No spaces or special characters**
- **Descriptive names** that indicate functionality

### **2. Component Naming**
- **Export names**: `PascalCase` (e.g., `Button`, `Card`, `Input`)
- **Variant names**: `camelCase` (e.g., `buttonVariants`, `badgeVariants`)
- **Consistent with React conventions**

### **3. Function Naming**
- **Utility functions**: `camelCase` (e.g., `cn`, `mergeClasses`)
- **Component functions**: `PascalCase` (e.g., `Button`, `Card`)
- **Hook functions**: `camelCase` starting with `use` (e.g., `useAtoms`)

## 🗂️ **File Purpose & Naming**

| Filename | Purpose | Exports | Naming Convention |
|----------|---------|---------|-------------------|
| `index.ts` | Main export file | All components | ✅ `index.ts` |
| `utils.ts` | Utility functions | `cn` | ✅ `utils.ts` |
| `button.tsx` | Button component | `Button`, `buttonVariants` | ✅ `button.tsx` |
| `card.tsx` | Card components | `Card`, `CardHeader`, etc. | ✅ `card.tsx` |
| `input.tsx` | Input component | `Input` | ✅ `input.tsx` |
| `label.tsx` | Label component | `Label` | ✅ `label.tsx` |
| `textarea.tsx` | Textarea component | `Textarea` | ✅ `textarea.tsx` |
| `badge.tsx` | Badge component | `Badge`, `badgeVariants` | ✅ `badge.tsx` |
| `select.tsx` | Select components | `Select`, `SelectGroup`, etc. | ✅ `select.tsx` |

## ✅ **What Was Fixed**

### **Before (Issues)**
```
❌ Code-component-7-349.tsx  # Auto-generated name
❌ Code-component-7-356.tsx  # Auto-generated name
❌ Code-component-7-362.tsx  # Auto-generated name
❌ Code-component-7-368.tsx  # Auto-generated name
❌ Code-component-7-374.tsx  # Auto-generated name
❌ Code-component-7-380.tsx  # Auto-generated name
❌ Code-component-7-386.tsx  # Auto-generated name
❌ Code-component-7-392.tsx  # Auto-generated name
❌ Code-component-7-461.tsx  # Auto-generated name
```

### **After (Clean)**
```
✅ utils.ts          # Utility functions
✅ button.tsx        # Button component
✅ card.tsx          # Card components
✅ input.tsx         # Input component
✅ label.tsx         # Label component
✅ textarea.tsx      # Textarea component
✅ badge.tsx         # Badge component
✅ select.tsx        # Select components
✅ index.ts          # Main export file
```

## 🎨 **Component Categories**

### **Form Components**
- `button.tsx` - Interactive buttons with variants
- `input.tsx` - Text input fields
- `label.tsx` - Form labels
- `textarea.tsx` - Multi-line text input
- `select.tsx` - Dropdown selection components

### **Layout Components**
- `card.tsx` - Container components for content

### **Display Components**
- `badge.tsx` - Status indicators and labels

### **Utility Files**
- `utils.ts` - Shared utility functions
- `index.ts` - Central export file

## 📚 **Best Practices**

### **1. File Organization**
- One component per file
- Related components in the same file (e.g., Card + CardHeader)
- Utilities in separate files
- Clear separation of concerns

### **2. Export Patterns**
```typescript
// Component + Variants
export { Button, buttonVariants } from "./button";

// Multiple related components
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "./card";

// Utility functions
export { cn } from "./utils";
```

### **3. Import Patterns**
```typescript
// In micro frontends
import { Button, Card, Input } from 'shell/atoms';

// In shell components
import { Button } from './button';
import { Card } from './card';
```

## 🚀 **Future Guidelines**

### **Adding New Components**
1. **Create file**: `component-name.tsx`
2. **Export component**: `export { ComponentName }`
3. **Update index.ts**: Add to exports
4. **Follow naming**: Use kebab-case for files, PascalCase for components

### **Adding New Utilities**
1. **Create file**: `utility-name.ts`
2. **Export function**: `export { utilityFunction }`
3. **Update index.ts**: Add to exports
4. **Follow naming**: Use camelCase for functions

### **Avoid These Patterns**
- ❌ `Code-component-XXX.tsx` (auto-generated names)
- ❌ `ComponentName.tsx` (PascalCase files)
- ❌ `component_name.tsx` (snake_case files)
- ❌ `component name.tsx` (spaces in names)
- ❌ `Component.tsx` (generic names)

## 🎯 **Summary**

The shell atoms directory now follows **clean, consistent naming conventions**:

- ✅ **Descriptive filenames** that indicate functionality
- ✅ **Consistent kebab-case** for file names
- ✅ **PascalCase** for component exports
- ✅ **camelCase** for utility functions
- ✅ **No duplicate files** or auto-generated names
- ✅ **Clear organization** by component type

This structure makes the codebase **maintainable**, **readable**, and **scalable** for future development! 🎉
