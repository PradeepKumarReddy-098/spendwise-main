import React from "react";
import "./EmptyState.css";

function EmptyState() {
  return (
    <div className="empty-state">
      <h4>No expense to show</h4>
      <p>Please add expense to display here.</p>
    </div>
  );
}

export default EmptyState;
