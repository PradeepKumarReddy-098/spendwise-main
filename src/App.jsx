// import React, { useState } from "react";
// import "./App.css";

// function App() {
//   const [count, setCount] = useState(0);

//   const handleClick = () => {
//     setCount(count + 1);
//   };

//   return (
//     <div className="counter">
//       <h2>{count}</h2>
//       <button className="btn" onClick={handleClick}>
//         +
//       </button>
//     </div>
//   );
// }

// export default App;

import Header from "./component/Header/Header.jsx";
import SummaryCard from "./component/SummaryCard/SummaryCard.jsx";
import ExpenseItem from "./component/ExpenseItem/ExpenseItem.jsx";
import EmptyState from "./component/EmptyState/EmptyState.jsx";
import { formatCurrency } from "./utils/formatCurrency.js";
import "./App.css";
const categories = [
  { id: 1, name: "Food", color: "#f47230", budget: 2500 },
  { id: 2, name: "Travel", color: "#257de0", budget: 3500 },
  { id: 3, name: "Shopping", color: "#ee7fac", budget: 1500 },
  { id: 4, name: "Bills", color: "#f2a600", budget: 18000 },
  { id: 5, name: "Entertainment", color: "#6a4ce2", budget: 1500 },
];
function App() {
  const userName = "john";
  const monthlyBudget = 30000;

  const expenses = [
    {
      id: 1,
      title: "House rent",
      amount: 15000,
      category: "Bills",
      date: "2026-12-01",
      notes: "Monthly rent of Home",
    },
    {
      id: 2,
      title: "Swiggy - Lunch",
      amount: 220,
      category: "Food",
      date: "2026-12-03",
      notes: "",
    },
    {
      id: 3,
      title: "Amazon order",
      amount: 1790,
      category: "Shopping",
      date: "2026-12-04",
      notes: "Buy HouseHold items",
    },
    {
      id: 4,
      title: "Metro recharge",
      amount: 500,
      category: "Travel",
      date: "2026-12-05",
      notes: "Paid for the metro",
    },
    {
      id: 5,
      title: "Movie tickets",
      amount: 640,
      category: "Entertainment",
      date: "2026-12-06",
      // notes: "",
    },
  ];

  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budgetLeft = monthlyBudget - totalSpent;

  return (
    <div className="app">
      <Header />
      <p>Hello, {userName}! Here is your spending this month</p>
      <div className="summary-grids">
        <SummaryCard title="Total Spent" value={formatCurrency(totalSpent)} />
        <SummaryCard
          title="Budget Left"
          value={formatCurrency(budgetLeft)}
          danger={budgetLeft < 0}
        />
        <SummaryCard title="Expenses" value={expenses.length} />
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
                paymentMethod="UPI"
                amount={expense.amount}
                notes={expense.notes}
              />
            ))}
          </ul>
        )}
      </div>
      <h3>Categories</h3>
    </div>
  );
}

export default App;
