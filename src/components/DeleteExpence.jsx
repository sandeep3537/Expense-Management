import React from "react";
import { deleteExpense } from "../services/authService";

const ExpenseList = ({ expenses, refreshExpenses }) => {
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this expense?")) {
      try {
        const response = await deleteExpense(id);
        alert(response.message);
        refreshExpenses(); // Re-fetch expenses after delete
      } catch (error) {
        console.error("Error deleting expense:", error);
      }
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">All Expenses</h2>
      <ul>
        {expenses.map((item) => (
          <li key={item.id} className="flex justify-between p-2 border-b">
            <div>
              <strong>{item.type_name}</strong> — ₹{item.amount} <br />
              <small>{item.description}</small>
            </div>
            <button
              className="bg-red-500 text-white px-3 py-1 rounded"
              onClick={() => handleDelete(item.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExpenseList;
