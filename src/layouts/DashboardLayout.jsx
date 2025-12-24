import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-indigo-700 text-white flex flex-col transition-all duration-300`}
      >
        <div className="flex items-center justify-between p-4 border-b border-indigo-500">
          <h2 className={`text-xl font-bold ${!sidebarOpen && "hidden"}`}>
            ExpenseMS
          </h2>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-white focus:outline-none"
          >
            {sidebarOpen ? "←" : "→"}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => navigate("/app/dashboard")}
            className="w-full text-left px-4 py-2 rounded-md hover:bg-indigo-600 transition"
          >
            Dashboard
          </button>
          <button
            onClick={() => navigate("/app/expenses")}
            className="w-full text-left px-4 py-2 rounded-md hover:bg-indigo-600 transition"
          >
            Expenses
          </button>
          <button
            onClick={() => navigate("/app/reports")}
            className="w-full text-left px-4 py-2 rounded-md hover:bg-indigo-600 transition"
          >
            Reports
          </button>
        </nav>

        <div className="p-4 border-t border-indigo-500">
          <button
            onClick={handleLogout}
            className="w-full px-4 py-2 text-left bg-red-600 hover:bg-red-700 rounded-md transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-col flex-1">
        {/* Header */}
        <header className="flex items-center justify-between bg-white shadow px-6 py-4">
          <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 font-medium">
              {localStorage.getItem("userName") || "User"}
            </span>
            <button
              onClick={handleLogout}
              className="bg-indigo-600 text-white px-4 py-1 rounded-md hover:bg-indigo-700 transition"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
