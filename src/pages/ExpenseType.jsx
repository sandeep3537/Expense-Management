import React, { useState, useEffect } from "react";
import { expenceType, getExpenseTypes, deleteExpenseType } from "../services/authService";

const ExpenseType = () => {
  const [typeName, setTypeName] = useState("");
  const [expenseTypes, setExpenseTypes] = useState([]);
  const [userId, setUserId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // ✅ Load user ID from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.id) {
      setUserId(storedUser.id);
    } else {
      alert("User not logged in!");
    }
  }, []);

  // ✅ Fetch expense types once userId is available
  useEffect(() => {
    if (userId) {
      fetchExpenseTypes(userId);
    }
  }, [userId]);

  // ✅ Add New Expense Type
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!typeName.trim()) {
      alert("Please enter an expense type name");
      return;
    }

    if (!userId) {
      alert("User not logged in!");
      return;
    }

    const formData = new FormData();
    formData.append("user_id", userId);
    formData.append("type_name", typeName.trim());

    setIsLoading(true);
    try {
      const response = await expenceType(formData);
      const data = response.data;

      if (data.success) {
        alert("✅ Expense Type Added Successfully!");
        setTypeName("");
        fetchExpenseTypes(userId);
      } else {
        alert(data.message || "Failed to add expense type!");
      }
    } catch (error) {
      console.error("Error adding expense type:", error);
      alert("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Fetch all expense types
  const fetchExpenseTypes = async (uid) => {
    setIsLoading(true);
    try {
      const response = await getExpenseTypes(uid);
      const data = response.data;

      if (data.success) {
        setExpenseTypes(data.data);
      } else {
        setExpenseTypes([]);
      }
    } catch (error) {
      console.error("Error fetching expense types:", error);
      alert("Failed to load expense types!");
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Delete expense type
  const handleDelete = async (typeId) => {
    if (!window.confirm("Are you sure you want to delete this expense type?")) return;

    setIsLoading(true);
    try {
      const response = await deleteExpenseType(typeId, userId);
      const data = response.data;

      if (data.success) {
        alert("🗑️ Expense Type Deleted Successfully!");
        fetchExpenseTypes(userId);
      } else {
        alert(data.message || "Failed to delete expense type!");
      }
    } catch (error) {
      console.error("Error deleting expense type:", error);
      alert("Something went wrong while deleting!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-2">
            Expense Type Management
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Create and manage your expense categories 🧾
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Add Form - Left Side on Desktop, Top on Mobile */}
          <div className="lg:col-span-1">
            <div className="bg-white bg-opacity-80 backdrop-blur-sm shadow-xl rounded-3xl p-6 sm:p-8 border border-purple-100 sticky top-4">
              <div className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl mb-6 mx-auto">
                <span className="text-3xl sm:text-4xl">🏷️</span>
              </div>
              
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2 text-center">
                Add New Type
              </h2>
              <p className="text-gray-500 text-sm text-center mb-6">
                Create a new expense category
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Type Name
                  </label>
                  <input
                    type="text"
                    value={typeName}
                    onChange={(e) => setTypeName(e.target.value)}
                    placeholder="e.g. Food, Rent, Travel..."
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-700 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
                    disabled={isLoading}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 sm:py-4 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isLoading ? "Processing..." : "Add Expense Type"}
                </button>
              </form>

              {/* Info Card */}
              <div className="mt-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <p className="text-xs text-indigo-600 font-medium">
                  💡 Tip: Create categories that match your spending habits for better tracking!
                </p>
              </div>
            </div>
          </div>

          {/* Expense Types List - Right Side on Desktop, Bottom on Mobile */}
          <div className="lg:col-span-2">
            <div className="bg-white bg-opacity-80 backdrop-blur-sm shadow-xl rounded-3xl p-6 sm:p-8 border border-purple-100">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-1">
                    Your Expense Types
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {expenseTypes.length} {expenseTypes.length === 1 ? 'category' : 'categories'} created
                  </p>
                </div>
                
                {expenseTypes.length > 0 && (
                  <div className="mt-4 sm:mt-0">
                    <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 rounded-full text-sm font-semibold">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                      Active
                    </span>
                  </div>
                )}
              </div>

              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-12 sm:py-16">
                  <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
                  <p className="text-gray-500 font-medium">Loading expense types...</p>
                </div>
              ) : expenseTypes.length === 0 ? (
                <div className="text-center py-12 sm:py-16">
                  <div className="text-6xl sm:text-7xl mb-4">📋</div>
                  <h4 className="text-xl sm:text-2xl font-bold text-gray-700 mb-2">
                    No Expense Types Yet
                  </h4>
                  <p className="text-gray-500 mb-6 text-sm sm:text-base">
                    Get started by creating your first expense category
                  </p>
                  <div className="inline-flex items-center space-x-2 bg-indigo-50 px-4 py-2 rounded-full text-indigo-600 text-sm font-medium">
                    <span>👈</span>
                    <span>Use the form to add one</span>
                  </div>
                </div>
              ) : (
                <>
                  {/* Desktop Table View */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-200">
                          <th className="text-left py-4 px-4 text-gray-600 font-bold text-sm uppercase tracking-wider">
                            Type Name
                          </th>
                          <th className="text-left py-4 px-4 text-gray-600 font-bold text-sm uppercase tracking-wider">
                            Created Date
                          </th>
                          <th className="text-center py-4 px-4 text-gray-600 font-bold text-sm uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {expenseTypes.map((type, index) => (
                          <tr 
                            key={type.id} 
                            className="border-b border-gray-100 hover:bg-purple-50 transition-colors"
                          >
                            <td className="py-4 px-4">
                              <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold">
                                  {type.name.charAt(0).toUpperCase()}
                                </div>
                                <span className="font-semibold text-gray-800 text-base">
                                  {type.name}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-4 text-gray-600">
                              {new Date(type.created_at).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'short',
                                day: 'numeric'
                              })}
                            </td>
                            <td className="py-4 px-4 text-center">
                              <button
                                onClick={() => handleDelete(type.id)}
                                className="inline-flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                              >
                                <span>🗑️</span>
                                <span>Delete</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card View */}
                  <div className="md:hidden space-y-4">
                    {expenseTypes.map((type, index) => (
                      <div 
                        key={type.id}
                        className="bg-gradient-to-br from-white to-purple-50 rounded-2xl p-5 shadow-md border border-purple-100 hover:shadow-lg transition-all"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3 flex-1">
                            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                              {type.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h4 className="font-bold text-gray-800 text-lg truncate">
                                {type.name}
                              </h4>
                              <p className="text-gray-500 text-xs mt-1">
                                📅 {new Date(type.created_at).toLocaleDateString('en-US', {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric'
                                })}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => handleDelete(type.id)}
                          className="w-full flex items-center justify-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transform active:scale-95 transition-all duration-200"
                        >
                          <span>🗑️</span>
                          <span>Delete Type</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Stats Footer */}
        {expenseTypes.length > 0 && (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 text-center shadow-lg border border-purple-100">
              <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-1">
                {expenseTypes.length}
              </div>
              <div className="text-gray-600 text-xs sm:text-sm font-semibold">Total Types</div>
            </div>
            <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 text-center shadow-lg border border-purple-100">
              <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-1">
                {expenseTypes.length > 0 ? 
                  new Date(expenseTypes[expenseTypes.length - 1].created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                  : '-'
                }
              </div>
              <div className="text-gray-600 text-xs sm:text-sm font-semibold">Last Added</div>
            </div>
            <div className="bg-white bg-opacity-80 backdrop-blur-sm rounded-2xl p-4 sm:p-6 text-center shadow-lg border border-purple-100 col-span-2 sm:col-span-1">
              <div className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-1">
                100%
              </div>
              <div className="text-gray-600 text-xs sm:text-sm font-semibold">Active</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpenseType;