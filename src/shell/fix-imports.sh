#!/bin/bash

# Fix all Radix UI imports to remove version numbers
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-slot@[0-9.]*/@radix-ui\/react-slot/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-aspect-ratio@[0-9.]*/@radix-ui\/react-aspect-ratio/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-alert-dialog@[0-9.]*/@radix-ui\/react-alert-dialog/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-tabs@[0-9.]*/@radix-ui\/react-tabs/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-slider@[0-9.]*/@radix-ui\/react-slider/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-popover@[0-9.]*/@radix-ui\/react-popover/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-progress@[0-9.]*/@radix-ui\/react-progress/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-hover-card@[0-9.]*/@radix-ui\/react-hover-card/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-dialog@[0-9.]*/@radix-ui\/react-dialog/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-scroll-area@[0-9.]*/@radix-ui\/react-scroll-area/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-label@[0-9.]*/@radix-ui\/react-label/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-navigation-menu@[0-9.]*/@radix-ui\/react-navigation-menu/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-tooltip@[0-9.]*/@radix-ui\/react-tooltip/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-switch@[0-9.]*/@radix-ui\/react-switch/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-avatar@[0-9.]*/@radix-ui\/react-avatar/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-checkbox@[0-9.]*/@radix-ui\/react-checkbox/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-collapsible@[0-9.]*/@radix-ui\/react-collapsible/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-dropdown-menu@[0-9.]*/@radix-ui\/react-dropdown-menu/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-select@[0-9.]*/@radix-ui\/react-select/g' {} \;
find src/components/ui -name "*.tsx" -exec sed -i '' 's/@radix-ui\/react-context-menu@[0-9.]*/@radix-ui\/react-context-menu/g' {} \;

# Fix class-variance-authority import
find src/components/ui -name "*.tsx" -exec sed -i '' 's/class-variance-authority@[0-9.]*/class-variance-authority/g' {} \;

echo "All imports fixed!"
