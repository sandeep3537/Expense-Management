import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  Tags, 
  PlusCircle, 
  FileText, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Wallet
} from "lucide-react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  const navItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/expense-type", icon: Tags, label: "Expenses Type" },
    { to: "/add-expense", icon: PlusCircle, label: "Add Expense" },
    { to: "/report", icon: FileText, label: "Expense Report" },
    { to: "/settings", icon: Settings, label: "Settings" }
  ];

  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-20"
      } bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white min-h-screen transition-all duration-300 flex flex-col shadow-2xl border-r border-slate-700/50`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-slate-700/50">
        <div className={`flex items-center gap-3 ${!isOpen && "hidden"}`}>
          <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-600/30">
            <Wallet className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold tracking-wide">ExpenseHub</h2>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-white transition-all duration-200 rounded-lg hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {isOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 mt-6 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-4 px-4 py-3.5 font-medium rounded-xl transition-all duration-200 group ${
                isActive
                  ? "bg-blue-600 shadow-lg shadow-blue-600/30"
                  : "hover:bg-slate-700/70 hover:translate-x-1"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon 
                  className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 ${
                    isActive ? "scale-110" : "group-hover:scale-110"
                  }`} 
                />
                <span
                  className={`${
                    !isOpen && "hidden"
                  } whitespace-nowrap font-semibold`}
                >
                  {item.label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700/50">
        <div
          className={`${
            isOpen ? "text-center" : "text-xs"
          } text-slate-400 font-medium`}
        >
          {isOpen ? (
            <div className="space-y-1">
              <p className="text-sm">© 2025 ExpenseHub</p>
              <p className="text-xs text-slate-500">Manage Smart, Save More</p>
            </div>
          ) : (
            <p className="text-center">©</p>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;