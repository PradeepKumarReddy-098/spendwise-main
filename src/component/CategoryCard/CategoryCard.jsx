import React from "react";
import { formatCurrency } from "../../utils/formatCurrency";
import "./CategoryCard.css";

function CategoryCard({ name, color, budget, spent }) {
  const percent = Math.min((spent / budget) * 100, 100);
  const isOver = spent > budget;
  return (
    <div className="category-card" style={{ borderLeft: `4px solid ${color}` }}>
      <div className="category-card-header">
        <h4>{name}</h4>
      </div>
      <p className="category-card-amount">
        {formatCurrency(spent)} of {formatCurrency(budget)}
      </p>
      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{
            width: `${percent}%`,
            backgroundColor: isOver ? "red" : color,
          }}
        ></div>
      </div>
    </div>
  );
}

export default CategoryCard;
