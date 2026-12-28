import { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import ExpenseItem from "../components/ExpenseItem";

function AllExpenses(){

const { expenses } = useContext(ExpenseContext);
const [selectedCategory, setSelectedCategory] = useState("All");
const [searchTerm, setSearchTerm] = useState("");

const filteredExpenses = expenses.filter((expense) => {
  const matchesCategory =
    selectedCategory === "All" ||
    expense.category === selectedCategory;

  const matchesSearch =
    expense.title.toLowerCase().includes(searchTerm.toLowerCase());

  return matchesCategory && matchesSearch;
});

return(
   <div className="all-expenses-page">
    <h1 className="all-expenses-title">All Expenses</h1>
    
<div className="expense-filters">
  <input
    type="text"
    placeholder="Search expenses..."
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
  />

  <select
    value={selectedCategory}
    onChange={(event) => setSelectedCategory(event.target.value)}
  >
    <option value="All">All Categories</option>
    <option value="Food">Food</option>
    <option value="Travel">Travel</option>
    <option value="Shopping">Shopping</option>
    <option value="Recharge">Recharge</option>
    <option value="Other">Other</option>
  </select>
</div>

   {filteredExpenses.length === 0 ? (
  <p>No expenses found!</p>
) : (
  filteredExpenses.map((expense) => (
    <ExpenseItem
      key={expense.id}
      id={expense.id}
      title={expense.title}
      amount={expense.amount}
      category={expense.category}
    />
  ))
)}
   </div>
    );
}

export default AllExpenses;