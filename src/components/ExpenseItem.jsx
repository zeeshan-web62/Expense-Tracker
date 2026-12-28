
import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { useNavigate } from "react-router-dom";

function ExpenseItem(props) {

const { deleteExpense, editExpense } = useContext(ExpenseContext);
const navigate = useNavigate();

function handleEdit() {
  editExpense(props.id);
  navigate("/add-expense");
}

  return (
    <div className="expense-item">
<h3 className="expense-title">{props.title}</h3>
<p className="expense-category">{props.category}</p>
<p
  className="expense-amount"
  style={{ color: props.amount > 500 ? "red" : "black" }}
>
  Amount: ₹{props.amount}
</p>
     <button onClick={() =>deleteExpense(props.id)}>
       Delete
     </button>
     <button onClick={handleEdit}>
      Edit
     </button>
    </div>
  );
}

export default ExpenseItem;