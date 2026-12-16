import React from "react";
import "./SummaryCard.css";

function SummaryCard({ title, value, danger, icon }) {
  return (
    <div className="summary-card">
      <div className="summary-card-icon">{icon}</div>
      <p className="summary-card-title">{title}</p>
      <h2 className={danger ? "summary-card-valu danger" : "summary-card-valu"}>
        {value}
      </h2>
    </div>
  );
}

export default SummaryCard;
