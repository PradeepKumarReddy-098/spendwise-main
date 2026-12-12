import React from "react";
import { formatCurrency, formatDate } from "../../utils/formatCurrency";
import "./ExpenseItem.css";

function ExpenseItem({ title, date, amount, category, notes }) {
  return (
    <li className="expense-item">
      <div>
        <p className="expense-title">{title}</p>
        <p className="expense-info">
          {category} | {formatDate(date)}
        </p>
      </div>
      {notes !== "" && <p>{notes}</p>}
      <strong>{formatCurrency(amount)}</strong>
    </li>
  );
}

export default ExpenseItem;
