import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ExpenseProvider } from "./context/ExpenseContext";
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.jsx'


createRoot(document.getElementById('root')).render(
 <BrowserRouter basename="/Expense-Tracker">
    <ExpenseProvider>
      <App />
    </ExpenseProvider>
  </BrowserRouter>
);
