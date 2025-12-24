import React, { useState, useEffect } from "react";
import { getDashboardData } from "../services/authService";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState({
    total_expenses: 0,
    monthly_expenses: 0,
    recent_transactions: [],
  });
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.id) {
      setUserId(storedUser.id);
    }
  }, []);

  useEffect(() => {
    if (userId) fetchDashboardData(userId);
  }, [userId]);

  const fetchDashboardData = async (uid) => {
    try {
      const response = await getDashboardData(uid);
      const data = response.data;
      if (data.success) {
        setDashboard(data);
      } else {
        alert(data.message || "Failed to load dashboard data");
      }
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Dashboard Overview 📊
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Total Expenses
          </h3>
          <p className="text-3xl font-bold text-indigo-600">
            ₹{dashboard.total_expenses.toLocaleString()}
          </p>
        </div>

        <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            Monthly Expenses
          </h3>
          <p className="text-3xl font-bold text-green-600">
            ₹{dashboard.monthly_expenses.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Recent Transactions */}
      <section className="mt-10">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          Recent Transactions 💸
        </h3>
        <div className="bg-white shadow-md rounded-2xl p-6 border border-gray-100">
          {dashboard.recent_transactions.length === 0 ? (
            <p className="text-gray-500">No recent transactions.</p>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-gray-600 border-b">
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Description</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.recent_transactions.map((tx) => (
                  <tr key={tx.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      {new Date(tx.expense_date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4">{tx.type_name || "N/A"}</td>
                    <td className="py-3 px-4">{tx.description || "-"}</td>
                    <td
                      className={`py-3 px-4 text-right ${
                        tx.amount < 0
                          ? "text-green-500"
                          : "text-red-500"
                      }`}
                    >
                      ₹{tx.amount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
