import React from "react";
import { useLocation } from "react-router-dom";
import { Plus } from "lucide-react";

function Header() {
  const location = useLocation();

  // Dynamic header content based on current route
  const getHeaderContent = () => {
    const path = location.pathname;

    // Integriti module routes
    if (path === "/integriti/assessment") {
      return {
        title: "Compliance Assessments",
        subtitle:
          "Overview of all compliance assessments and their current status",
        action: (
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            New Assessment
          </button>
        ),
      };
    } else if (path === "/integriti/policy-generator") {
      return {
        title: "Policy Generator",
        subtitle:
          "Create and manage organizational policies with AI assistance",
        action: (
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            New Policy
          </button>
        ),
      };
    } else if (path === "/integriti/policy-vault") {
      return {
        title: "Policy Vault",
        subtitle:
          "Secure storage and version control for all policies",
        action: (
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Upload Policy
          </button>
        ),
      };
    } else if (path === "/integriti/internal-audit") {
      return {
        title: "Internal Audit",
        subtitle:
          "Audit planning, execution, and reporting workflows",
        action: (
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            New Audit
          </button>
        ),
      };
    } else if (path === "/integriti/user-list") {
      return {
        title: "User List",
        subtitle: "Manage users, roles, and access permissions",
        action: (
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </button>
        ),
      };
    } else if (path.startsWith("/integriti")) {
      return {
        title: "Integriti Dashboard from here ?9999999",
        subtitle:
          "Comprehensive policy management and compliance platform",
        action: null,
      };
    }

    // Vigil module routes
    else if (path.startsWith("/vigil")) {
      return {
        title: "Vigil Dashboard",
        subtitle:
          "Monitoring and surveillance platform for security operations",
        action: null,
      };
    }

    // Clarity module routes
    else if (path.startsWith("/clarity")) {
      return {
        title: "Clarity Dashboard",
        subtitle:
          "Analytics and reporting platform for data insights",
        action: null,
      };
    }

    // Watchdog module routes
    else if (path.startsWith("/watchdog")) {
      return {
        title: "Watchdog Dashboard",
        subtitle: "User management and access control platform",
        action: null,
      };
    }

    // Company module routes
    else if (path.startsWith("/company")) {
      return {
        title: "Company Dashboard",
        subtitle:
          "Enterprise settings and organizational management platform",
        action: null,
      };
    }

    // Finance module routes
    else if (path.startsWith("/finance")) {
      return {
        title: "Finance Dashboard",
        subtitle: "Financial management and budgeting platform",
        action: null,
      };
    }

    // Default/Home
    else {
      return {
        title: "TrueArmor Platform",
        subtitle:
          "Microfrontend architecture for compliance and security",
        action: null,
      };
    }
  };

  const headerContent = getHeaderContent();

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Page title and subtitle */}
        <div className="flex-1">
          <h1 className="text-2xl text-gray-900 mb-1">
            {headerContent.title}
          </h1>
          <p className="text-sm text-gray-600">
            {headerContent.subtitle}
          </p>
        </div>

        {/* Right side - Action button */}
        <div className="flex items-center">
          {/* Action Button */}
          {headerContent.action && (
            <div>{headerContent.action}</div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;