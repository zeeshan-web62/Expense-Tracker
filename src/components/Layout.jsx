
import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <nav>
        <NavLink to="/">Dashboard</NavLink>
        <NavLink to="/expenses">All Expenses</NavLink>
        <NavLink to="/add-expense">Add Expense</NavLink>
      </nav>

      <Outlet />
    </div>
  );
}

export default Layout;