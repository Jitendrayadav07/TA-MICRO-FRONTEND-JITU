import { useLocation } from 'react-router-dom';
import { pageInfoService } from '../services/pageInfoService';

// Custom hook for managing page information
export const usePageInfo = () => {
  const location = useLocation();
  
  const pageInfo = pageInfoService.getPageInfo(location.pathname);
  const isDashboard = pageInfoService.isDashboardPage(location.pathname);
  
  return {
    title: pageInfo.title,
    subtitle: pageInfo.subtitle,
    isDashboard,
    pathname: location.pathname
  };
};
