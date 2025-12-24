import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import MainPage from "./pages/MainPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import ExpenseType from "./pages/ExpenseType";
import { useEffect, useState } from "react";
import AddExpense from "./pages/AddExpense";
import DeviceManager from "./components/DeviceManager";
import ExpenseReport from "./pages/ExpenseReport";

function AppLayout() {
  const location = useLocation();
  const [showLayout, setShowLayout] = useState(false);
  useEffect(() => {
    const protectedPaths = ["/dashboard", "/profile", "/settings", "/expense-type", "/add-expense", "/settings", "/report"];
    setShowLayout(protectedPaths.some((path) => location.pathname.startsWith(path)));
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {showLayout && <Sidebar />}
      <div className="flex-1 flex flex-col">
        {showLayout && <Header />}
        <main className="flex-1 p-6">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<MainPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /> </ProtectedRoute>} />
            <Route path="/expense-type" element={<ProtectedRoute><ExpenseType /> </ProtectedRoute>} /> 
            <Route path="/add-expense" element={<ProtectedRoute><AddExpense /> </ProtectedRoute>} /> 
            <Route path="/settings" element={<ProtectedRoute><DeviceManager /> </ProtectedRoute>} /> 
            <Route path="/report" element={<ProtectedRoute><ExpenseReport /> </ProtectedRoute>} /> 
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}

export default App;
