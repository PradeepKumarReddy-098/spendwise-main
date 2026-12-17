import { useState } from "react";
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
import { formatCurrency, formatDate } from "./utils/formatCurrency.js";
import { getCategorySpent } from "./utils/expensesStatus.js";
import "./App.css";

const initalCategories = [
  { id: 1, name: "Food", color: "#f47230", budget: 2500 },
  { id: 2, name: "Travel", color: "#257de0", budget: 3500 },
  { id: 3, name: "Shopping", color: "#ee7fac", budget: 1500 },
  { id: 4, name: "Bills", color: "#f2a600", budget: 18000 },
  { id: 5, name: "Entertainment", color: "#6a4ce2", budget: 1500 },
];
const initalExpenses = [
  {
    id: 1,
    title: "House rent",
    amount: 15000,
    category: "Bills",
    date: "2026-12-01",
    paymentMethod: "UPI",
    notes: "Monthly rent of Home",
  },
  {
    id: 2,
    title: "Swiggy - Lunch",
    amount: 220,
    category: "Food",
    date: "2026-12-03",
    paymentMethod: "UPI",
    notes: "",
  },
  {
    id: 3,
    title: "Amazon order",
    amount: 1790,
    category: "Shopping",
    date: "2026-12-04",
    paymentMethod: "UPI",
    notes: "Buy HouseHold items",
  },
  {
    id: 4,
    title: "Metro recharge",
    amount: 500,
    category: "Travel",
    date: "2026-12-05",
    paymentMethod: "UPI",
    notes: "Paid for the metro",
  },
  {
    id: 5,
    title: "Movie tickets",
    amount: 640,
    paymentMethod: "UPI",
    category: "Entertainment",
    date: "2026-12-06",
    notes: "",
  },
];

function App() {
  const userName = "john";
  const monthlyBudget = 30000;

  const [expenses, setExpenses] = useState(initalExpenses);
  const [categories, setCategories] = useState(initalCategories);
  const [deleting, setDeleting] = useState(null);
  const [showExpensesForm, setShowExpensesForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budgetLeft = monthlyBudget - totalSpent;

  function handleDelete(id) {
    setExpenses(expenses.filter((item) => item.id !== id));
    setDeleting(null);
  }

  function openAddForm() {
    setEditingExpense(null);
    setIsFormOpen(true);
  }

  function openEditForm(expense) {
    setEditingExpense(expense);
    setShowExpensesForm(true);
  }

  function closeForm() {
    setShowExpensesForm(false);
    setEditingExpense(null);
  }

  function handleSaveData(expense) {
    if (editingExpense) {
      setExpenses(
        expenses.map((e) =>
          e.id === editingExpense.id
            ? { ...expense, id: editingExpense.id }
            : e,
        ),
      );
    } else {
      const newExpense = { ...expense, id: Date.now() };
      setExpenses([newExpense, ...expenses]);
    }
    setShowExpensesForm(false);
    setEditingExpense(null);
  }

  // const onSave = handleSaveData()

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
