import { useLocation } from 'react-router-dom';

// Shared hook for managing page information across all modules
export const usePageInfo = (atoms, moduleName) => {
  const location = useLocation();
  
  if (!atoms || !atoms.pageInfoService) {
    // Fallback if service not available
    return {
      title: moduleName ? moduleName.charAt(0).toUpperCase() + moduleName.slice(1) : 'Module',
      subtitle: 'Micro Frontend Module',
      isDashboard: false,
      pathname: location.pathname
    };
  }
  
  const pageInfo = atoms.pageInfoService.getPageInfo(location.pathname, moduleName);
  const isDashboard = atoms.pageInfoService.isDashboardPage(location.pathname, moduleName);
  
  return {
    title: pageInfo.title,
    subtitle: pageInfo.subtitle,
    isDashboard,
    pathname: location.pathname
  };
};
