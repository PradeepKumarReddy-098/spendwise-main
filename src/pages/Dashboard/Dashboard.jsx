import { useContext } from "react";
import { Link } from "react-router-dom";
import { FiTrendingUp, FiTarget, FiList } from "react-icons/fi";
import { ExpenseContext } from "../../context/ExpenseContext";
import { AuthContext } from "../../context/AuthContext";
import SummaryCard from "../../component/SummaryCard/SummaryCard";
import ExpenseItem from "../../component/ExpenseItem/ExpenseItem";
import EmptyState from "../../component/EmptyState/EmptyState";
import { formatCurrency, getToday } from "../../utils/formatCurrency";
import { getMonthlyTotals } from "../../utils/expensesStatus";
import MonthlyBarChart from "../../component/MonthlyBarChart/MonthlyBarChart";
import "./Dashboard.css";

function Dashboard() {
  const { expenses } = useContext(ExpenseContext);
  const { user } = useContext(AuthContext);
  const { name, monthlyBudget } = user;
  const thisMonth = getToday().slice(0, 7); // 2026-12
  const thisMonthExpenses = expenses.filter((expense) =>
    expense.date.startsWith(thisMonth),
  );
  const totalSpent = thisMonthExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );
  const budgetLeft = monthlyBudget - totalSpent;
  const recentExpenses = expenses.slice(0, 5);

  const data = getMonthlyTotals(expenses, 6);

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

      <MonthlyBarChart data={data} />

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
