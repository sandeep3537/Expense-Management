import React from "react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between bg-white shadow-md px-6 py-3 border-b border-gray-200">
      <h1 className="text-2xl font-bold text-indigo-700 tracking-tight">
        Expense Manager 💰
      </h1>
      <div className="flex items-center space-x-4">
        <span className="font-semibold text-gray-700">
          👋 {user?.name || "Guest"}
        </span>
        <button
          onClick={handleLogout}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Header;
