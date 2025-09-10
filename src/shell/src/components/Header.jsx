import React from "react";
import { useLocation } from "react-router-dom";
import { Plus, Download, Share, MoreHorizontal, ArrowLeft } from "lucide-react";

function Header() {
  const location = useLocation();

  // Dynamic header content based on current route
  const getHeaderContent = () => {
    const path = location.pathname;

    // Home page
    if (path === "/") {
      return {
        title: "TrueArmor Dashboard",
        subtitle: "Welcome to your security and compliance platform",
        action: (
          <div className="flex space-x-2">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center text-sm">
              <Plus className="w-4 h-4 mr-2" />
              Quick Start
            </button>
            <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg flex items-center text-sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </button>
          </div>
        )
      };
    }

    // Integriti module routes
    if (path.startsWith("/integriti")) {
      if (path === "/integriti") {
        return {
          title: "Integriti Dashboard ????????",
          subtitle: "Policy Management & Compliance Overview",
          action: (
            <div className="flex space-x-2">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center text-sm">
                <Plus className="w-4 h-4 mr-2" />
                New Policy
              </button>
              <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg flex items-center text-sm">
                <Share className="w-4 h-4 mr-2" />
                Share
              </button>
            </div>
          )
        };
      }
      
      if (path === "/integriti/policy-generator") {
        return {
          title: "Policy Generator",
          subtitle: "Create and manage organizational policies with AI assistance",
          action: (
            <div className="flex space-x-2">
              <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center text-sm">
                <Plus className="w-4 h-4 mr-2" />
                Generate Policy
              </button>
              <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg flex items-center text-sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </button>
            </div>
          )
        };
      }
      
      if (path === "/integriti/assessment") {
        return {
          title: "Compliance Assessments",
          subtitle: "Overview of all compliance assessments and their current status",
          action: (
            <div className="flex space-x-2">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center text-sm">
                <Plus className="w-4 h-4 mr-2" />
                New Assessment
              </button>
              <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg flex items-center text-sm">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          )
        };
      }
    }

    // Vigil module routes
    if (path.startsWith("/vigil")) {
      if (path === "/vigil") {
        return {
          title: "Vigil Dashboard",
          subtitle: "Security Monitoring & Threat Detection Overview",
          action: (
            <div className="flex space-x-2">
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center text-sm">
                <Plus className="w-4 h-4 mr-2" />
                New Alert
              </button>
              <button className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg flex items-center text-sm">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </button>
            </div>
          )
        };
      }
    }

    // Default fallback
    return {
      title: "Dashboard",
      subtitle: "Overview and management",
      action: (
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center text-sm">
          <Plus className="w-4 h-4 mr-2" />
          New Item
        </button>
      )
    };
  };

  const { title, subtitle, action } = getHeaderContent();

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
            <p className="text-sm text-gray-500">{subtitle}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          {action}
        </div>
      </div>
    </div>
  );
}

export default Header;
