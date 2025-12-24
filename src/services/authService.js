import api from "./api";

// Register user
export const registerUser = async (formData) => {
  const response = await api.post("register.php", formData);
  return response.data;
};

// Login user
export const loginUser = async (email, password) => {
  const response = await api.post("login.php", email, password);
  return response.data;
};

export const expenceType = async (formData) => {
  try {
    const response = await api.post("store_expense_type.php", formData);
    return response;
  } catch (error) {
    console.error("Error in expenceType API:", error);
    throw error;
  }
};

export const getExpenseTypes = async (userId) => {
  const formData = new FormData();
  formData.append("user_id", userId);

  const response = await api.post("get_expense_types.php", formData);
  return response;
};


export const deleteExpenseType = async (typeId, userId) => {
  const formData = new FormData();
  formData.append("type_id", typeId);
  formData.append("user_id", userId);

  return await api.post("delete_expense_type.php", formData);
};


export const addExpense = async (payload) => {
  return await api.post("add_expense.php", payload);
};
export const getExpenses = async (userId) => {
  const formData = new FormData();
  formData.append("user_id", userId);
  return await api.post("get_expenses.php", formData);
};
export const updateExpense = async (expenseData) => {
  const response = await api.post("update_expense.php", expenseData);
  return response.data;
};
export const deleteExpense = async (expenseId) => {
  const response = await api.post("delete_expense.php", { expense_id: expenseId });
  return response.data;
};

export const getDashboardData = async (userId) => {
  const formData = new FormData();
  formData.append("user_id", userId);
  return await api.post("get_dashboard_data.php", formData);
};
