import { createContext, useState, useEffect } from "react";
import expensesData from "../data/Expenses";

export const ExpenseContext = createContext();

export function ExpenseProvider({ children }) {
 
const [expenses, setExpenses] = useState(() => {
  try {
    const savedExpenses = localStorage.getItem("expenses");

    return savedExpenses
      ? JSON.parse(savedExpenses)
      : expensesData;

  } catch (error) {
    console.error("Error loading expenses:", error);
    return expensesData;
  }
});


useEffect(() => {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}, [expenses]);

const [editingExpense, setEditingExpense] = useState(null);

  function addExpense(expense) {
  const newExpense = {
    id: Date.now(),
    title: expense.title,
    amount: expense.amount,
    category: "other"
  };
  setExpenses([...expenses, newExpense]);
}

function deleteExpense(id) {
  const updatedExpenses = expenses.filter(
    expense => expense.id !== id
  );

  setExpenses(updatedExpenses);
}

function editExpense(id) {
  const selectedExpense = expenses.find(
    expense => expense.id === id
  );

  setEditingExpense(selectedExpense);
}


function updateExpense(updatedExpense) {
  console.log("Updated expense received:", updatedExpense);

  setExpenses(prevExpenses =>
    prevExpenses.map(expense =>
      expense.id === updatedExpense.id
        ? updatedExpense
        : expense
    )
  );

  setEditingExpense(null);
}


  return (
    <ExpenseContext.Provider 
 value={{
  expenses,
  setExpenses,
  editingExpense,
  setEditingExpense,
  addExpense,
  deleteExpense,
  editExpense,
  updateExpense
 }}
    >
      {children}
    </ExpenseContext.Provider>
  );
}