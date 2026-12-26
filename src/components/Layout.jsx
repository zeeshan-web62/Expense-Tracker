
import { NavLink, Outlet } from "react-router-dom";

function Layout() {
  return (
    <div>
      <nav className="navbar">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/expenses"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          All Expenses
        </NavLink>

        <NavLink
          to="/add-expense"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          Add Expense
        </NavLink>
      </nav>

      <Outlet />
    </div>
  );
}

export default Layout;
