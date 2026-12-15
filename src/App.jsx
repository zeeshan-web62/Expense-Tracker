
import { Routes, Route,NavLink} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AllExpenses from "./pages/AllExpenses";
import AddExpense from "./pages/AddExpense";
import NotFound from "./pages/NotFound";
import Layout from "./components/Layout";
import ExpenseDetails from "./pages/ExpenseDetails";

function App() {
  return (
    <Routes>
      
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="expenses" element={<AllExpenses />} />
        <Route path="add-expense" element={<AddExpense />} />
        <Route path="*" element={<NotFound />} />
        <Route path="expenses" element={<AllExpenses />} />
        <Route path="expenses/:id" element={<ExpenseDetails />} />
      </Route>
    </Routes>
  );
}

export default App;

// Learning Git diff command