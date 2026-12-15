
import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

function Dashboard(){
  
    const { expenses } = useContext(ExpenseContext);
    const totalExpenses = expenses.reduce((sum, expense) => {
  return sum + expense.amount;
  }, 0);

    return(

        <div>
           <h1>Dashboard</h1>
          <h2>Total Expenses: ₹{totalExpenses}</h2>
          <p>Total Transactions: {expenses.length}</p>
        </div>
    )
}

export default Dashboard;