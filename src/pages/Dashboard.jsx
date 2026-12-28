import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import SummaryCard from "../components/SummaryCard";
import "../App.css";

function Dashboard() {
  const { expenses } = useContext(ExpenseContext);
  const totalExpenses = expenses.reduce((sum, expense) => {
    return sum + expense.amount;
  }, 0);

  const highestExpense = Math.max(...expenses.map((expense) => expense.amount));

  const categoryTotals = expenses.reduce((totals, expense) => {
    if (totals[expense.category]) {
      totals[expense.category] += expense.amount;
    } else {
      totals[expense.category] = expense.amount;
    }

    return totals;
  }, {});

  return (
    <div>
      <h1 className="dashboard-title">Dashboard</h1>
      <div className="summary-grid">
      <SummaryCard title="Total Expenses" value={`₹${totalExpenses}`} />

      <SummaryCard title="Total Transactions" value={expenses.length} />

      <SummaryCard title="Highest Expense" value={`₹${highestExpense}`} />
</div>

<div className="category-summary">
      <h3>Category-wise Expenses</h3>
      {Object.entries(categoryTotals).map(([category, amount]) => (
        <p key={category}>
          {category}: ₹{amount}
        </p>
      ))}
      </div>
    </div>
  );
}

export default Dashboard;
