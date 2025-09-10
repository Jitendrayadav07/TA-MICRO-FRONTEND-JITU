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
        subtitle: "Overview of all compliance assessments and their current status",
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
        subtitle: "Create and manage organizational policies with AI assistance",
        action: (
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            New Policy
          </button>
        ),
      };
    } else if (path.startsWith("/integriti")) {
      return {
        title: "Integriti Dashboard from here ?????",
        subtitle: "Comprehensive policy management and compliance platform",
        action: null,
      };
    }
    // Other modules...
    else if (path.startsWith("/vigil")) {
      return {
        title: "Vigil Dashboard",
        subtitle: "Security monitoring and threat detection platform",
        action: null,
      };
    }
    else if (path.startsWith("/clarity")) {
      return {
        title: "Clarity Dashboard", 
        subtitle: "Business intelligence and analytics platform",
        action: null,
      };
    }
    else if (path.startsWith("/watchdog")) {
      return {
        title: "Watchdog Dashboard",
        subtitle: "System monitoring and performance tracking",
        action: null,
      };
    }
    else if (path.startsWith("/company")) {
      return {
        title: "Company Dashboard",
        subtitle: "Company management and organizational tools",
        action: null,
      };
    }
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
        subtitle: "True microfrontend architecture for enterprise solutions",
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
          {headerContent.action && (
            <div>{headerContent.action}</div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;