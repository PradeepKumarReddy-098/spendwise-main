import { useState, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Expenses from "./pages/Expenses/Expenses.jsx";
import Categories from "./pages/Categories/Categories.jsx";
import Profile from "./pages/Profile/Profile.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import { ExpenseProvider } from "./context/ExpenseContext.jsx";
import { FiTrendingUp } from "react-icons/fi";
import { FiTarget, FiPlus } from "react-icons/fi";
import { FaThList } from "react-icons/fa";
import Header from "./component/Header/Header.jsx";
import SummaryCard from "./component/SummaryCard/SummaryCard.jsx";
import ExpenseItem from "./component/ExpenseItem/ExpenseItem.jsx";
import EmptyState from "./component/EmptyState/EmptyState.jsx";
import CategoryCard from "./component/CategoryCard/CategoryCard.jsx";
import MainLayout from "./layouts/MainLayout.jsx";
import ConfirmDialog from "./component/ConfirmDialog/ConfirmDialog.jsx";
import ExpenseFormModal from "./component/ExpenseFormModal/ExpenseFormModal.jsx";
import Loader from "./component/Loader/Loader.jsx";
import ErrorState from "./component/ErrorState/ErrorState.jsx";
import {
  getExpenses,
  getCategories,
  createExpense,
  updateExpense,
  deleteExpense,
} from "./services/api.js";
import "./App.css";

function App() {
  const userName = "john";
  const monthlyBudget = 30000;

  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [deleting, setDeleting] = useState(null);
  const [showExpensesForm, setShowExpensesForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryConter, setRetryConter] = useState(0);
  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budgetLeft = monthlyBudget - totalSpent;

  // function handleRetry() {
  //   setLoading(true);
  //   setRetryConter(retryConter + 1);
  // }

  // useEffect(() => {
  //   async function loadData() {
  //     try {
  //       const expensesResponse = await getExpenses();
  //       const categoriesResponse = await getCategories();
  //       setExpenses(expensesResponse);
  //       setCategories(categoriesResponse);
  //     } catch {
  //       console.log("Data is not loaded", retryConter);
  //       setError("Data is not loaded. Please check the server and Retry");
  //     } finally {
  //       setLoading(false);
  //     }
  //   }
  //   loadData();
  // }, [retryConter]);

  // if (loading) {
  //   return <Loader />;
  // }

  // if (error) {
  //   return (
  //     <MainLayout>
  //       <ErrorState message={error} onRetry={handleRetry} />
  //     </MainLayout>
  //   );
  // }

  return (
    <Routes>
      <Route
        element={
          <ExpenseProvider>
            <MainLayout />
          </ExpenseProvider>
        }
      >
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route
          path="/dashboard"
          element={
            <Dashboard
              userName={userName}
              monthlyBudget={monthlyBudget}
              expenses={expenses}
            />
          }
        />
        <Route path="/expenses" element={<Expenses />} />

        <Route path="/categories" element={<Categories />} />
        <Route
          path="/profile"
          element={
            <Profile userName={userName} monthlyBudget={monthlyBudget} />
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="/exit" element={<h1>I"M outside of main layout</h1>} />
    </Routes>
  );
}

export default App;
