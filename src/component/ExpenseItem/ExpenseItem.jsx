import React from "react";
import { MdDelete } from "react-icons/md";
import { formatCurrency, formatDate } from "../../utils/formatCurrency";
import "./ExpenseItem.css";

function ExpenseItem({ title, date, amount, category, notes, onDelete }) {
  return (
    <li className="expense-item">
      <div>
        <p className="expense-title">{title}</p>
        <p className="expense-info">
          {category} | {formatDate(date)}
        </p>
      </div>
      {notes !== "" && <p>{notes}</p>}
      <div className="expense-actions">
        <strong>{formatCurrency(amount)}</strong>
        <button className="icon-btn" onClick={onDelete}>
          <MdDelete />
        </button>
      </div>
    </li>
  );
}

export default ExpenseItem;
