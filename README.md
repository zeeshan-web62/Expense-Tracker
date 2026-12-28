# Expense Tracker

A responsive expense management application built with React and Vite. Track daily expenses, organize transactions by category, and monitor your spending through a dashboard.

## Features

- **Dashboard:** View total expenses, transaction count, and highest expense.
- **Add Expenses:** Add expenses with title, amount, and category.
- **Edit & Delete:** Update or remove existing expenses.
- **Category Management:** Organize expenses into Food, Travel, Shopping, Recharge, and Other.
- **Search:** Search expenses by title.
- **Category Filter:** Filter expenses by category.
- **Form Validation:** Prevent empty titles, invalid amounts, and missing categories.
- **Expense Details:** View individual expense details.
- **Local Storage:** Persist expense data across browser refreshes.
- **Responsive Design:** Supports desktop and mobile screens.

## Technologies Used

- React
- JavaScript
- Vite
- React Router DOM
- Context API
- CSS3
- Browser LocalStorage
- Git & GitHub

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/zeeshan-web62/Expense-Tracker.git
   ```

2. Navigate to the project directory:

   ```bash
   cd Expense-Tracker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Project Structure

```text
src/
├── components/
│   ├── ExpenseForm.jsx
│   ├── ExpenseItem.jsx
│   ├── Layout.jsx
│   └── SummaryCard.jsx
├── context/
│   └── ExpenseContext.jsx
├── data/
│   └── Expenses.js
├── pages/
│   ├── Dashboard.jsx
│   ├── AllExpenses.jsx
│   ├── AddExpense.jsx
│   ├── ExpenseDetails.jsx
│   └── NotFound.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Learning Outcomes

Through this project, I practised:

- Building reusable React components.
- Managing state using React Hooks.
- Sharing application state using Context API.
- Implementing CRUD operations.
- Working with React Router.
- Persisting data using LocalStorage.
- Implementing search and filtering functionality.
- Building responsive layouts with CSS.
- Using Git and GitHub for version control.

## Future Improvements

- Backend integration using Node.js and Express.
- Database integration using PostgreSQL.
- Monthly expense reports and charts.
- User authentication.

## Author

**Zeeshan Ansari**

GitHub: [zeeshan-web62](https://github.com/zeeshan-web62)

---

⭐ If you find this project useful, consider giving it a star!