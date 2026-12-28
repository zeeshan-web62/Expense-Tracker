import { useState, useEffect, useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

function ExpenseForm() {
  const { editingExpense, addExpense, updateExpense } =
    useContext(ExpenseContext);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(String(editingExpense.amount));
      setCategory(editingExpense.category);
    }
  }, [editingExpense]);

  function validateForm() {
    const newErrors = {};

    if (title.trim() === "") {
      newErrors.title = "Please enter expense title";
    }

    if (amount === "" || Number(amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }

    if (category === "") {
      newErrors.category = "Please select a category";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    if (editingExpense) {
      updateExpense({
        id: editingExpense.id,
        title: title,
        amount: Number(amount),
        category: category,
      });
    } else {
      addExpense({
        title: title,
        amount: Number(amount),
        category: category,
      });
    }

    setTitle("");
    setAmount("");
    setCategory("");
    setErrors({});
  }

  return (
    <form onSubmit={handleSubmit} className="expense-form">
      <input
        type="text"
        placeholder="Enter expense name"
        value={title}
        onChange={(event) => {
          setTitle(event.target.value);
          setErrors((prev) => ({
            ...prev,
            title: "",
          }));
        }}
      />

      {errors.title && <p className="error-message">{errors.title}</p>}

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(event) => {
          setAmount(event.target.value);
          setErrors((prev) => ({
            ...prev,
            amount: "",
          }));
        }}
      />

      {errors.amount && <p className="error-message">{errors.amount}</p>}

      <select
        value={category}
        onChange={(event) => {
          setCategory(event.target.value);
          setErrors((prev) => ({
            ...prev,
            category: "",
          }));
        }}
      >
<option value="" disabled>Select Category</option>
<option value="Food">Food</option>
<option value="Travel">Travel</option>
<option value="Shopping">Shopping</option>
<option value="Recharge">Recharge</option>
<option value="Other">Other</option>
      </select>

      {errors.category && <p className="error-message">{errors.category}</p>}
      <button type="submit">
        {editingExpense ? "Update Expense" : "Add Expense"}
      </button>
    </form>
  );
}

export default ExpenseForm;
