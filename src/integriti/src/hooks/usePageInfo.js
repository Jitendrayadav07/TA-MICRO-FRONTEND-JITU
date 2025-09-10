import { useLocation } from 'react-router-dom';

// Custom hook for managing page information using shared service
export const usePageInfo = (atoms) => {
  const location = useLocation();
  
  if (!atoms || !atoms.pageInfoService) {
    // Fallback if service not available
    return {
      title: 'Integriti',
      subtitle: 'Policy Management & Compliance Platform',
      isDashboard: false,
      pathname: location.pathname
    };
  }
  
  const pageInfo = atoms.pageInfoService.getPageInfo(location.pathname, 'integriti');
  const isDashboard = atoms.pageInfoService.isDashboardPage(location.pathname, 'integriti');
  
  return {
    title: pageInfo.title,
    subtitle: pageInfo.subtitle,
    isDashboard,
    pathname: location.pathname
  };
};
