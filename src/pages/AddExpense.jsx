import React, { useState, useEffect } from "react";
import {
  getExpenseTypes,
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
} from "../services/authService";

const AddExpense = () => {
  const [userId, setUserId] = useState(null);
  const [typeId, setTypeId] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [expenseDate, setExpenseDate] = useState("");
  const [expenseTypes, setExpenseTypes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);

  // 🔍 Filter states
  const [filterType, setFilterType] = useState("");
  const [filterStartDate, setFilterStartDate] = useState("");
  const [filterEndDate, setFilterEndDate] = useState("");

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.id) {
      setUserId(storedUser.id);
      fetchExpenseTypes(storedUser.id);
      fetchExpenses(storedUser.id);
    } else {
      alert("User not logged in!");
    }
  }, []);

  const fetchExpenseTypes = async (uid) => {
    try {
      const response = await getExpenseTypes(uid);
      const data = response.data;
      if (data.success) setExpenseTypes(data.data);
    } catch (error) {
      console.error("Error fetching expense types:", error);
    }
  };

  const fetchExpenses = async (uid, filters = {}) => {
    try {
      const response = await getExpenses(uid);
      const data = response.data;

      if (data.success) {
        let filteredData = data.data;

        // 🔹 Apply filters locally
        if (filters.type) {
          filteredData = filteredData.filter(
            (exp) => exp.type_id === parseInt(filters.type)
          );
        }

        if (filters.startDate && filters.endDate) {
          filteredData = filteredData.filter(
            (exp) =>
              exp.expense_date >= filters.startDate &&
              exp.expense_date <= filters.endDate
          );
        }

        setExpenses(filteredData);
      } else {
        setExpenses([]);
      }
    } catch (error) {
      console.error("Error fetching expenses:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!typeId || !amount || !expenseDate) {
      alert("Please fill all required fields!");
      return;
    }

    const payload = {
      user_id: userId,
      type_id: typeId,
      amount,
      description,
      expense_date: expenseDate,
    };

    try {
      let data;
      if (editingExpense) {
        payload.id = editingExpense.id;
        data = await updateExpense(payload);
      } else {
        const formData = new FormData();
        Object.entries(payload).forEach(([key, value]) =>
          formData.append(key, value)
        );
        const response = await addExpense(formData);
        data = response.data;
      }

      if (data.success) {
        alert(editingExpense ? "Expense Updated!" : "Expense Added!");
        resetForm();
        fetchExpenses(userId);
      } else {
        alert(data.message || "Failed to save expense!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Something went wrong!");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;

    try {
      const response = await deleteExpense(id);
      const data = response;
      if (data.success) {
        alert("Expense deleted successfully!");
        fetchExpenses(userId);
      } else {
        alert(data.message || "Failed to delete expense");
      }
    } catch (error) {
      console.error("Error deleting expense:", error);
      alert("Something went wrong while deleting!");
    }
  };

  const resetForm = () => {
    setTypeId("");
    setAmount("");
    setDescription("");
    setExpenseDate("");
    setEditingExpense(null);
  };

  const startEditing = (exp) => {
    setEditingExpense(exp);
    setTypeId(exp.type_id);
    setAmount(exp.amount);
    setDescription(exp.description);
    setExpenseDate(exp.expense_date);
  };

  const handleFilter = () => {
    fetchExpenses(userId, {
      type: filterType,
      startDate: filterStartDate,
      endDate: filterEndDate,
    });
  };

  const clearFilters = () => {
    setFilterType("");
    setFilterStartDate("");
    setFilterEndDate("");
    fetchExpenses(userId);
  };

  const totalExpenses = expenses.reduce(
    (sum, exp) => sum + parseFloat(exp.amount || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2 flex items-center gap-3">
            <span className="text-5xl">💸</span>
            Expense Tracker
          </h1>
          <p className="text-gray-600 text-lg">Manage your expenses efficiently</p>
        </div>

        {/* Total Card */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl shadow-xl p-6 mb-8 text-white">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-indigo-100 text-sm mb-1">Total Expenses</p>
              <p className="text-3xl font-bold">
                ₹{totalExpenses.toLocaleString()}
              </p>
            </div>
            <div className="text-5xl">📊</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow-xl rounded-3xl p-6 border border-gray-100 sticky top-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="text-3xl">📝</span>
                {editingExpense ? "Edit Expense" : "Add Expense"}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Type
                  </label>
                  <select
                    value={typeId}
                    onChange={(e) => setTypeId(e.target.value)}
                    className="w-full border rounded-xl px-4 py-3 bg-gray-50"
                  >
                    <option value="">-- Select Type --</option>
                    {expenseTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Amount
                  </label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full border rounded-xl px-4 py-3 bg-gray-50"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full border rounded-xl px-4 py-3 bg-gray-50"
                  ></textarea>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 text-sm">
                    Date
                  </label>
                  <input
                    type="date"
                    value={expenseDate}
                    onChange={(e) => setExpenseDate(e.target.value)}
                    className="w-full border rounded-xl px-4 py-3 bg-gray-50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-bold"
                >
                  {editingExpense ? "Update Expense" : "Add Expense"}
                </button>

                {editingExpense && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="w-full mt-2 bg-gray-200 text-gray-800 py-3 rounded-xl font-semibold"
                  >
                    Cancel Edit
                  </button>
                )}
              </form>
            </div>
          </div>

          {/* List */}
          {/* List */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow-xl rounded-3xl p-6 border border-gray-100">
              <div className="flex flex-wrap items-end justify-between mb-6 gap-4">
                <h3 className="text-2xl font-bold">All Expenses</h3>

                {/* Filters */}
                <div className="flex flex-wrap gap-3">
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                    className="border px-3 py-2 rounded-lg text-sm"
                  >
                    <option value="">All Types</option>
                    {expenseTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.name}
                      </option>
                    ))}
                  </select>

                  <input
                    type="date"
                    value={filterStartDate}
                    onChange={(e) => setFilterStartDate(e.target.value)}
                    className="border px-3 py-2 rounded-lg text-sm"
                  />
                  <input
                    type="date"
                    value={filterEndDate}
                    onChange={(e) => setFilterEndDate(e.target.value)}
                    className="border px-3 py-2 rounded-lg text-sm"
                  />

                  <button
                    onClick={handleFilter}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold"
                  >
                    Filter
                  </button>
                  <button
                    onClick={clearFilters}
                    className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold"
                  >
                    Clear
                  </button>
                </div>
              </div>

              {/* Pagination Logic */}
              {(() => {
                const [currentPage, setCurrentPage] = useState(1);
                const itemsPerPage = 5;
                const totalPages = Math.ceil(expenses.length / itemsPerPage);
                const indexOfLast = currentPage * itemsPerPage;
                const indexOfFirst = indexOfLast - itemsPerPage;
                const currentExpenses = expenses.slice(indexOfFirst, indexOfLast);

                return (
                  <>
                    {expenses.length === 0 ? (
                      <p className="text-gray-500 text-center py-10">No expenses found</p>
                    ) : (
                      <>
                        {currentExpenses.map((exp) => (
                          <div
                            key={exp.id}
                            className="bg-gray-50 rounded-2xl p-5 mb-3 border-l-4 border-indigo-500 flex justify-between"
                          >
                            <div>
                              <p className="text-lg font-semibold">{exp.type_name}</p>
                              <p className="text-sm text-gray-600">{exp.description}</p>
                              <p className="text-xs text-gray-400">{exp.expense_date}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xl font-bold text-gray-800">
                                ₹{exp.amount}
                              </p>
                              <button
                                onClick={() => startEditing(exp)}
                                className="mt-2 text-indigo-600 font-semibold hover:underline mr-2"
                              >
                                Edit
                              </button>
                              <button
                                className="bg-red-500 text-white px-3 py-1 rounded"
                                onClick={() => handleDelete(exp.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}

                        {/* Pagination Controls */}
                        <div className="flex justify-center items-center gap-2 mt-6">
                          <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                            className={`px-3 py-1 rounded-lg font-semibold ${currentPage === 1
                                ? "bg-gray-200 text-gray-500"
                                : "bg-indigo-600 text-white"
                              }`}
                          >
                            Prev
                          </button>

                          {[...Array(totalPages)].map((_, i) => (
                            <button
                              key={i}
                              onClick={() => setCurrentPage(i + 1)}
                              className={`px-3 py-1 rounded-lg font-semibold ${currentPage === i + 1
                                  ? "bg-indigo-600 text-white"
                                  : "bg-gray-200 text-gray-800"
                                }`}
                            >
                              {i + 1}
                            </button>
                          ))}

                          <button
                            onClick={() =>
                              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                            }
                            disabled={currentPage === totalPages}
                            className={`px-3 py-1 rounded-lg font-semibold ${currentPage === totalPages
                                ? "bg-gray-200 text-gray-500"
                                : "bg-indigo-600 text-white"
                              }`}
                          >
                            Next
                          </button>
                        </div>
                      </>
                    )}
                  </>
                );
              })()}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AddExpense;
