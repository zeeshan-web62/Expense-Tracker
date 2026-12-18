import { useState, useEffect, useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";



function ExpenseForm(){
  const {
  editingExpense,
  addExpense,
  updateExpense
} = useContext(ExpenseContext);


const [title, setTitle] = useState(""); 
const [amount, setAmount] = useState(""); 
const [category, setCategory] = useState("Food");

useEffect(() => {
  if (editingExpense) {
    setTitle(editingExpense.title);
    setAmount(String(editingExpense.amount));
    setCategory(editingExpense.category);
  }
}, [editingExpense]);

function handleSubmit(event) {
  event.preventDefault();
  console.log(title,amount);
if (editingExpense) {
  updateExpense({
    id: editingExpense.id,
    title: title,
    amount: Number(amount),
    category: category
  });
} else {
addExpense({
  title: title,
  amount: Number(amount),
  category: category
});
}
 
setTitle("");
setAmount("");
}
  return (
    <form onSubmit={handleSubmit}> 
     
        <input type="text"
         placeholder="Enter expense name"
         value={title}
         onChange={(event) => setTitle(event.target.value)} />
      
      <input 
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}/>  
   
     <select
  value={category}
  onChange={(event) => setCategory(event.target.value)}
>
  <option value="Food">Food</option>
  <option value="Travel">Travel</option>
  <option value="Shopping">Shopping</option>
  <option value="Recharge">Recharge</option>
  <option value="Other">Other</option>
  </select>

       <button type="submit">
       {editingExpense ? "Update Expense" : "Add Expense"}
       </button>
   
    </form>
  );
}

export default ExpenseForm;