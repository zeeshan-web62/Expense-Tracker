import { useParams } from "react-router-dom";
import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

function ExpenseDetails() {
  const { expenses } = useContext(ExpenseContext);  
  const { id } = useParams();

  const expense = expenses.find(
  item => item.id === Number(id)
);

if (!expense) {
  return <h2>Expense not found!</h2>;
}

  return (
  <div>
    <h1>Expense Details</h1>

    <h2>{expense.title}</h2>
    <p>Amount: ₹{expense.amount}</p>
    <p>Category: {expense.category}</p>
  </div>
);
}

export default ExpenseDetails;