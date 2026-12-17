import { useState } from "react";
import Modal from "../Modal/Modal";
import { getToday } from "../../utils/formatCurrency";
import "./ExpenseFormModal.css";

const paymentMethods = ["UPI", "Card", "Cash"];

function createInitalFormData(expense, categories) {
  if (expense) {
    return { ...expense, amount: String(expense.amount) };
  }
  return {
    title: "",
    amount: "",
    category: categories[0].name,
    date: getToday(),
    paymentMethod: paymentMethods[1],
    notes: "",
  };
}

function ExpenseFormModal({ categories, onClose, onSave, expense }) {
  console.log(expense);
  const [form, setForm] = useState(createInitalFormData(expense, categories));
  const [errors, setErrors] = useState({});

  const isEditing = expense !== null;

  const validateExpense = () => {
    const errors = {
      titleError: "",
      amountError: "",
      dateError: "",
    };
    if (form.title.trim() === "") {
      errors.titleError = "Title is required";
    }
    if (form.amount === "") {
      errors.amountError = "Amount is required";
    }
    if (Number(form.amount) <= 0) {
      errors.amountError = "Amount must be greathan 0";
    }
    if (form.date === "") {
      errors.dateError = "Date is requied";
    } else if (form.date > getToday()) {
      errors.dateError = "Date should be till today";
    }

    return errors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newError = validateExpense();
    if (
      newError.titleError !== "" ||
      newError.amountError !== "" ||
      newError.dateError !== ""
    ) {
      setErrors(newError);
      return;
    }

    const structuredData = {
      ...form,
      title: form.title.trim(),
      amount: Number(form.amount),
      notes: form.notes.trim(),
    };
    onSave(structuredData);
  };

  function handleChange(event) {
    const { value, name } = event.target;
    setForm({ ...form, [name]: value });
  }

  return (
    <Modal title={isEditing ? "Edit Expense" : "Add Expense"} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            className="input"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Swiggy - Dinner"
          />
          {errors.titleError && (
            <p className="error-text">{errors.titleError}</p>
          )}
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="amount">Amount (₹)</label>
            <input
              id="amount"
              name="amount"
              type="number"
              min={0}
              className="input"
              value={form.amount}
              onChange={handleChange}
              placeholder="0"
            />
            {errors.amountError && (
              <p className="error-text">{errors.amountError}</p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              name="date"
              type="date"
              max={getToday()}
              className="input"
              value={form.date}
              onChange={handleChange}
            />
          </div>
          {errors.dateError && <p className="error-text">{errors.dateError}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            className="input"
            value={form.category}
            onChange={handleChange}
          >
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <span className="form-label">Payment method</span>
          <div className="radio-group">
            {paymentMethods.map((method) => (
              <label key={method} className="radio-option">
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method}
                  checked={form.paymentMethod === method}
                  onChange={handleChange}
                />
                {method}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="notes">Notes (optional)</label>
          <textarea
            id="notes"
            name="notes"
            className="input"
            value={form.notes}
            onChange={handleChange}
            placeholder="Anything to remember about this expense"
          />
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {isEditing ? "Save Change" : "Add expense"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default ExpenseFormModal;
