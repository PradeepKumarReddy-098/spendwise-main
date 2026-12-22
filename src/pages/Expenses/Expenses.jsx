import { useState, useContext } from "react";
import { FiPlus } from "react-icons/fi";
import { ExpenseContext } from "../../context/ExpenseContext";
import ExpenseItem from "../../component/ExpenseItem/ExpenseItem";
import EmptyState from "../../component/EmptyState/EmptyState";
import ExpenseFormModal from "../../component/ExpenseFormModal/ExpenseFormModal";
import ConfirmDialog from "../../component/ConfirmDialog/ConfirmDialog";
//{ expenses, categories, onAdd, onUpdate, onDelete }
function Expenses() {
  const { expenses, categories, addExpense, editExpense, removeExpense } =
    useContext(ExpenseContext);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [deletingExpense, setDeletingExpense] = useState(null);

  function openAddForm() {
    setEditingExpense(null);
    setIsFormOpen(true);
  }

  function openEditForm(expense) {
    setEditingExpense(expense);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingExpense(null);
  }

  async function handleSave(formData) {
    try {
      if (editingExpense) {
        await editExpense(editingExpense.id, formData);
      } else {
        await addExpense(formData);
      }
      closeForm();
    } catch {
      alert("Could not save the expense. Is json-server running?");
    }
  }

  async function handleConfirmDelete() {
    try {
      await removeExpense(deletingExpense.id);
    } catch {
      alert("Could not delete the expense. Is json-server running?");
    }
    setDeletingExpense(null);
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>All expenses</h2>
          <p>Add, edit and delete everything you have spent.</p>
        </div>
        <button className="btn btn-primary" onClick={openAddForm}>
          <FiPlus /> Add Expense
        </button>
      </div>

      <div className="card">
        {expenses.length === 0 ? (
          <EmptyState
            title="No expenses yet"
            message="Add your first expense to get started."
          />
        ) : (
          <ul>
            {expenses.map((expense) => (
              <ExpenseItem
                key={expense.id}
                title={expense.title}
                category={expense.category}
                date={expense.date}
                amount={expense.amount}
                paymentMethod={expense.paymentMethod}
                notes={expense.notes}
                onEdit={() => openEditForm(expense)}
                onDelete={() => setDeletingExpense(expense)}
              />
            ))}
          </ul>
        )}
      </div>

      {isFormOpen && (
        <ExpenseFormModal
          expense={editingExpense}
          categories={categories}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}

      {deletingExpense && (
        <ConfirmDialog
          title="Delete expense?"
          message={`"${deletingExpense.title}" will be deleted permanently.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingExpense(null)}
        />
      )}
    </div>
  );
}

export default Expenses;
