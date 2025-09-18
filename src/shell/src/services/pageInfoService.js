// Shared service for managing page information across all modules
class PageInfoService {
  constructor() {
    this.moduleConfigs = {
      integriti: {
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
      },
      vigil: {
        '/vigil': {
          title: 'Vigil Dashboard',
          subtitle: 'Security Monitoring & Threat Detection Overview',
          isDashboard: true
        },
        '/vigil/monitoring': {
          title: 'Security Monitoring',
          subtitle: 'Real-time security monitoring and alerts',
          isDashboard: false
        },
        '/vigil/alerts': {
          title: 'Security Alerts',
          subtitle: 'Manage and respond to security alerts',
          isDashboard: false
        },
        '/vigil/surveillance': {
          title: 'Surveillance',
          subtitle: 'Video surveillance and monitoring systems',
          isDashboard: false
        },
        '/vigil/security-events': {
          title: 'Security Events',
          subtitle: 'Track and analyze security events',
          isDashboard: false
        }
      },
      clarity: {
        '/clarity': {
          title: 'Clarity Dashboard',
          subtitle: 'Data Analytics & Reporting Overview',
          isDashboard: true
        },
        '/clarity/analytics': {
          title: 'Analytics',
          subtitle: 'Advanced data analytics and insights',
          isDashboard: false
        },
        '/clarity/reports': {
          title: 'Reports',
          subtitle: 'Generate and manage reports',
          isDashboard: false
        },
        '/clarity/data-sources': {
          title: 'Data Sources',
          subtitle: 'Manage data sources and connections',
          isDashboard: false
        }
      },
      watchdog: {
        '/watchdog': {
          title: 'Watchdog Dashboard',
          subtitle: 'System Monitoring & Alerting Overview',
          isDashboard: true
        },
        '/watchdog/system-health': {
          title: 'System Health',
          subtitle: 'Monitor system health and performance',
          isDashboard: false
        },
        '/watchdog/alerts': {
          title: 'Alerts',
          subtitle: 'Manage system alerts and notifications',
          isDashboard: false
        },
        '/watchdog/logs': {
          title: 'Logs',
          subtitle: 'View and analyze system logs',
          isDashboard: false
        }
      },
      company: {
        '/company': {
          title: 'Company Dashboard',
          subtitle: 'Company Management & Directory Overview',
          isDashboard: true
        },
        '/company/directory': {
          title: 'Directory',
          subtitle: 'Employee directory and profiles',
          isDashboard: false
        },
        '/company/departments': {
          title: 'Departments',
          subtitle: 'Manage departments and teams',
          isDashboard: false
        },
        '/company/settings': {
          title: 'Settings',
          subtitle: 'Company settings and configuration',
          isDashboard: false
        }
      },
      finance: {
        '/finance': {
          title: 'Finance Dashboard',
          subtitle: 'Financial Management & Accounting Overview',
          isDashboard: true
        },
        '/finance/transactions': {
          title: 'Transactions',
          subtitle: 'Manage financial transactions',
          isDashboard: false
        },
        '/finance/reports': {
          title: 'Reports',
          subtitle: 'Financial reports and analytics',
          isDashboard: false
        },
        '/finance/budget': {
          title: 'Budget',
          subtitle: 'Budget planning and management',
          isDashboard: false
        }
      }
    };
  }

  getPageInfo(pathname, moduleName) {
    const moduleConfig = this.moduleConfigs[moduleName];
    if (!moduleConfig) {
      return this.getDefaultPageInfo(moduleName);
    }

    // Handle exact matches first
    if (moduleConfig[pathname]) {
      return moduleConfig[pathname];
    }

    // Handle path includes matches
    for (const [path, config] of Object.entries(moduleConfig)) {
      if (pathname.includes(path) && path !== `/${moduleName}`) {
        return config;
      }
    }

    // Default fallback
    return this.getDefaultPageInfo(moduleName);
  }

  getDefaultPageInfo(moduleName) {
    const defaults = {
      integriti: {
        title: 'Integriti',
        subtitle: 'Policy Management & Compliance Platform',
        isDashboard: false
      },
      vigil: {
        title: 'Vigil',
        subtitle: 'Security Monitoring & Threat Detection Platform',
        isDashboard: false
      },
      clarity: {
        title: 'Clarity',
        subtitle: 'Data Analytics & Reporting Platform',
        isDashboard: false
      },
      watchdog: {
        title: 'Watchdog',
        subtitle: 'System Monitoring & Alerting Platform',
        isDashboard: false
      },
      company: {
        title: 'Company',
        subtitle: 'Company Management & Directory Platform',
        isDashboard: false
      },
      finance: {
        title: 'Finance',
        subtitle: 'Financial Management & Accounting Platform',
        isDashboard: false
      }
    };

    return defaults[moduleName] || {
      title: 'Module',
      subtitle: 'Micro Frontend Module',
      isDashboard: false
    };
  }

  isDashboardPage(pathname, moduleName) {
    const pageInfo = this.getPageInfo(pathname, moduleName);
    return pageInfo.isDashboard;
  }

  getPageTitle(pathname, moduleName) {
    const pageInfo = this.getPageInfo(pathname, moduleName);
    return pageInfo.title;
  }

  getPageSubtitle(pathname, moduleName) {
    const pageInfo = this.getPageInfo(pathname, moduleName);
    return pageInfo.subtitle;
  }
}

// Export singleton instance
export const pageInfoService = new PageInfoService();
