import { useContext } from "react";
import { Link } from "react-router-dom";
import { FiTrendingUp, FiTarget, FiList } from "react-icons/fi";
import { ExpenseContext } from "../../context/ExpenseContext";
import { AuthContext } from "../../context/AuthContext";
import SummaryCard from "../../component/SummaryCard/SummaryCard";
import ExpenseItem from "../../component/ExpenseItem/ExpenseItem";
import EmptyState from "../../component/EmptyState/EmptyState";
import { formatCurrency } from "../../utils/formatCurrency";
import "./Dashboard.css";

function Dashboard() {
  const { expenses } = useContext(ExpenseContext);
  const { user } = useContext(AuthContext);
  const { name, monthlyBudget } = user;
  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const budgetLeft = monthlyBudget - totalSpent;
  const recentExpenses = expenses.slice(0, 5);

  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Hi, {name}!</h2>
          <p>Here is your spending this month.</p>
        </div>
      </div>

      <div className="summary-grid">
        <SummaryCard
          title="Total spent"
          value={formatCurrency(totalSpent)}
          icon={<FiTrendingUp />}
        />
        <SummaryCard
          title="Budget left"
          value={formatCurrency(budgetLeft)}
          icon={<FiTarget />}
          danger={budgetLeft < 0}
        />
        <SummaryCard
          title="Expenses"
          value={expenses.length}
          icon={<FiList />}
        />
      </div>

      <div className="card">
        <div className="dashboard-recent-header">
          <h3 className="card-title">Recent expenses</h3>
          <Link to="/expenses">View all</Link>
        </div>
        {expenses.length === 0 ? (
          <EmptyState
            title="No expenses yet"
            message="Add your first expense on the Expenses page."
          />
        ) : (
          <ul>
            {recentExpenses.map((expense) => (
              <ExpenseItem
                key={expense.id}
                title={expense.title}
                category={expense.category}
                date={expense.date}
                amount={expense.amount}
                paymentMethod={expense.paymentMethod}
                notes={expense.notes}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
