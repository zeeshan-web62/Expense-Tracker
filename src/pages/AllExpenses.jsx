import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import ExpenseItem from "../components/ExpenseItem";

function AllExpenses(){

const { expenses } = useContext(ExpenseContext);

return(
   <div>
    <h1>All Expenses</h1>
    {expenses.map((expense) =>(
     <ExpenseItem
       key={expense.id}
      id={expense.id}
      title={expense.title}
      amount={expense.amount}
      category={expense.category}
     />
    ))}
   </div>
    );
}

export default AllExpenses;