// Service for managing page information and routing logic
class PageInfoService {
  constructor() {
    this.pageConfig = {
      '/integriti': {
        title: 'Integriti Dashboards',
        subtitle: 'Policy Management & Compliance Overview',
        isDashboard: true
      },
      '/integriti/policy-generator': {
        title: 'Policy Generator',
        subtitle: 'Create and manage compliance policies',
        isDashboard: false
      },
      '/integriti/policy-vault': {
        title: 'Policy Vault',
        subtitle: 'Secure storage for all policies',
        isDashboard: false
      },
      '/integriti/assessment': {
        title: 'Compliance Assessment',
        subtitle: 'Assess compliance with current policies',
        isDashboard: false
      },
      '/integriti/internal-audit': {
        title: 'Internal Audit',
        subtitle: 'Internal audit management and tracking',
        isDashboard: false
      },
      '/integriti/user-list': {
        title: 'User Management',
        subtitle: 'Manage user access and permissions',
        isDashboard: false
      }
    };
  }

  getPageInfo(pathname) {
    // Handle exact matches first
    if (this.pageConfig[pathname]) {
      return this.pageConfig[pathname];
    }

    // Handle path includes matches
    for (const [path, config] of Object.entries(this.pageConfig)) {
      if (pathname.includes(path) && path !== '/integriti') {
        return config;
      }
    }

    // Default fallback
    return {
      title: 'Integriti',
      subtitle: 'Policy Management & Compliance Platform',
      isDashboard: false
    };
  }

  isDashboardPage(pathname) {
    const pageInfo = this.getPageInfo(pathname);
    return pageInfo.isDashboard;
  }

  getPageTitle(pathname) {
    const pageInfo = this.getPageInfo(pathname);
    return pageInfo.title;
  }

  getPageSubtitle(pathname) {
    const pageInfo = this.getPageInfo(pathname);
    return pageInfo.subtitle;
  }
}

// Export singleton instance
export const pageInfoService = new PageInfoService();
