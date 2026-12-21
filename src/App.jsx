import { useState, useEffect } from "react";
import axios from "axios";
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

  async function handleDelete(id) {
    try {
      const data = await deleteExpense(id);
      setExpenses(expenses.filter((item) => item.id !== id));
    } catch {
      setError("Something went wrong plese check the server");
    } finally {
      setDeleting(null);
    }
  }

  function openEditForm(expense) {
    setEditingExpense(expense);
    setShowExpensesForm(true);
  }

  function closeForm() {
    setShowExpensesForm(false);
    setEditingExpense(null);
  }

  async function handleSaveData(expense) {
    if (editingExpense) {
      const edited = await updateExpense(editingExpense.id, expense);
      setExpenses(expenses.map((e) => (e.id === edited.id ? edited : e)));
      closeForm();
    } else {
      try {
        const created = await createExpense(expense);
        setExpenses([created, ...expenses]);
        setShowExpensesForm(false);
        setEditingExpense(null);
      } catch {
        setError("Something went wrong plese check the server");
      }
    }
  }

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
    <MainLayout>
      <div className="app">
        {showExpensesForm && (
          <ExpenseFormModal
            expense={editingExpense}
            onClose={closeForm}
            categories={categories}
            onSave={handleSaveData}
          />
        )}
        {deleting && (
          <ConfirmDialog
            title="Delete expense?"
            message={`${deleting.title} will be delete permently.`}
            onCancel={() => setDeleting(null)}
            onConfirm={() => handleDelete(deleting.id)}
          />
        )}
        <Header />
        <div className="page-header">
          <div>
            <h2>Hi, {userName}!</h2>
            <p>Here is your spending this month. </p>
          </div>
          <button
            onClick={() => setShowExpensesForm(true)}
            className="btn btn-primary"
          >
            <FiPlus /> Add Expenses
          </button>
        </div>

        <div className="summary-grids">
          <SummaryCard
            title="Total Spent"
            value={formatCurrency(totalSpent)}
            icon={<FiTrendingUp />}
          />
          <SummaryCard
            title="Budget Left"
            value={formatCurrency(budgetLeft)}
            danger={budgetLeft < 0}
            icon={<FiTarget />}
          />
          <SummaryCard
            title="Expenses"
            value={expenses.length}
            icon={<FaThList />}
          />
        </div>
        <div className="card">
          <h3>Recent Expenses</h3>
          {expenses.length === 0 ? (
            <EmptyState />
          ) : (
            <ul className="expenses-list">
              {expenses.map((expense) => (
                <ExpenseItem
                  key={expense.id}
                  title={expense.title}
                  category={expense.category}
                  date={expense.date}
                  paymentMethod={expense.paymentMethod}
                  amount={expense.amount}
                  notes={expense.notes}
                  onDelete={() => setDeleting(expense)}
                  onEdit={() => openEditForm(expense)}
                />
              ))}
            </ul>
          )}
        </div>
        <div className="expenses-category">
          <h3>Categories</h3>
          <div className="category-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                name={category.name}
                color={category.color}
                budget={category.budget}
                spent={getCategorySpent(expenses, category.name)}
              />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default App;
