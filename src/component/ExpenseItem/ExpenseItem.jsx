import React from "react";
import { MdDelete } from "react-icons/md";
import { FiEdit2 } from "react-icons/fi";
import { formatCurrency, formatDate } from "../../utils/formatCurrency";
import "./ExpenseItem.css";

function ExpenseItem({
  title,
  date,
  amount,
  category,
  notes,
  paymentMethod,
  onDelete,
  onEdit,
}) {
  return (
    <li className="expense-item">
      <div>
        <p className="expense-title">{title}</p>
        <p className="expense-info">
          {category} | {formatDate(date)} | {paymentMethod}
        </p>
      </div>
      {notes !== "" && <p>{notes}</p>}
      <div className="expense-actions">
        <strong>{formatCurrency(amount)}</strong>
        {onEdit && (
          <button className="icon-btn" onClick={onEdit} title="Edit">
            <FiEdit2 />
          </button>
        )}
        {onDelete && (
          <button className="icon-btn" onClick={onDelete}>
            <MdDelete />
          </button>
        )}
      </div>
    </li>
  );
}

export default ExpenseItem;
