
import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { Link, useNavigate } from "react-router-dom";

function ExpenseItem(props) {

const { deleteExpense, editExpense } = useContext(ExpenseContext);
const navigate = useNavigate();

function handleEdit() {
  editExpense(props.id);
  navigate("/add-expense");
}

  return (
    <div>
      <h3>
  <Link to={`/expenses/${props.id}`}>
    {props.title}
  </Link>
</h3>
      <p>Category: {props.category}</p>
      <p style={{color:props.amount >500 ? "red" : "black"}}>Amount: ₹{props.amount}</p>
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