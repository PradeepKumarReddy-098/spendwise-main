import { useState, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import Expenses from "./pages/Expenses/Expenses.jsx";
import Categories from "./pages/Categories/Categories.jsx";
import Profile from "./pages/Profile/Profile.jsx";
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
import { formatCurrency, formatDate } from "./utils/formatCurrency.js";
import { getCategorySpent } from "./utils/expensesStatus.js";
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

  async function handleAddExpense(formData) {
    const created = await createExpense(formData);
    setExpenses([created, ...expenses]);
  }

  async function handleUpdateExpense(id, formData) {
    const updated = await updateExpense(id, formData);
    setExpenses(
      expenses.map((expense) =>
        expense.id === updated.id ? updated : expense,
      ),
    );
  }

  async function handleDeleteExpense(id) {
    await deleteExpense(id);
    setExpenses(expenses.filter((expense) => expense.id !== id));
  }

  // async function handleDelete(id) {
  //   try {
  //     const data = await deleteExpense(id);
  //     setExpenses(expenses.filter((item) => item.id !== id));
  //   } catch {
  //     setError("Something went wrong plese check the server");
  //   } finally {
  //     setDeleting(null);
  //   }
  // }

  // function openEditForm(expense) {
  //   setEditingExpense(expense);
  //   setShowExpensesForm(true);
  // }

  // function closeForm() {
  //   setShowExpensesForm(false);
  //   setEditingExpense(null);
  // }

  // async function handleSaveData(expense) {
  //   if (editingExpense) {
  //     const edited = await updateExpense(editingExpense.id, expense);
  //     setExpenses(expenses.map((e) => (e.id === edited.id ? edited : e)));
  //     closeForm();
  //   } else {
  //     try {
  //       const created = await createExpense(expense);
  //       setExpenses([created, ...expenses]);
  //       setShowExpensesForm(false);
  //       setEditingExpense(null);
  //     } catch {
  //       setError("Something went wrong plese check the server");
  //     }
  //   }
  // }

  function handleRetry() {
    setLoading(true);
    setRetryConter(retryConter + 1);
  }

  useEffect(() => {
    async function loadData() {
      try {
        const expensesResponse = await getExpenses();
        const categoriesResponse = await getCategories();
        setExpenses(expensesResponse);
        setCategories(categoriesResponse);
      } catch {
        console.log("Data is not loaded", retryConter);
        setError("Data is not loaded. Please check the server and Retry");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [retryConter]);

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <MainLayout>
        <ErrorState message={error} onRetry={handleRetry} />
      </MainLayout>
    );
  }

  return (
    <Routes>
      <Route element={<MainLayout />}>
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
        <Route
          path="/expenses"
          element={
            <Expenses
              expenses={expenses}
              categories={categories}
              onAdd={handleAddExpense}
              onUpdate={handleUpdateExpense}
              onDelete={handleDeleteExpense}
            />
          }
        />

        <Route
          path="/categories"
          element={<Categories expenses={expenses} categories={categories} />}
        />
        <Route
          path="/profile"
          element={
            <Profile userName={userName} monthlyBudget={monthlyBudget} />
          }
        />
      </Route>
      <Route path="/exit" element={<h1>I"M outside of main layout</h1>} />
    </Routes>
  );
}

export default App;
