import { createContext, useEffect, useState } from "react";
import Loader from "../component/Loader/Loader";
import ErrorState from "../component/ErrorState/ErrorState";
import {
  getExpenses,
  getCategories,
  createExpense,
  updateExpense,
  deleteExpense,
} from "../services/api";

export const ExpenseContext = createContext(null);

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    async function loadData() {
      try {
        const expensesData = await getExpenses();
        const categoriesData = await getCategories();

        setExpenses(expensesData);
        setCategories(categoriesData);
        setError("");
      } catch {
        setError(
          "Cannot reach the server. Is json-server running? (npm run server)",
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [reloadCount]);

  function handleRetry() {
    setLoading(true);
    setReloadCount(reloadCount + 1);
  }

  async function addExpense(formData) {
    const created = await createExpense(formData);
    setExpenses([created, ...expenses]);
  }

  async function editExpense(id, formData) {
    const updated = await updateExpense(id, formData);
    setExpenses(
      expenses.map((expense) =>
        expense.id === updated.id ? updated : expense,
      ),
    );
  }

  async function removeExpense(id) {
    await deleteExpense(id);
    setExpenses(expenses.filter((expense) => expense.id !== id));
  }

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorState message={error} onRetry={handleRetry} />;
  }

  const value = {
    expenses,
    categories,
    addExpense,
    editExpense,
    removeExpense,
  };

  return (
    <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
  );
}
