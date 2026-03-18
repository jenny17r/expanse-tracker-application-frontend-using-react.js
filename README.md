# React Expense Tracker

A simple and scalable expense tracking application built using React. This project demonstrates how to manage financial transactions, calculate balances, and structure a React application using reusable components. It is designed as a step-by-step learning project that can later be extended into a full-stack application using a Spring Boot backend.

---

## Features

* Add income and expense transactions
* Delete transactions
* Display transaction history
* Calculate total balance
* Separate income and expense totals
* Responsive and clean user interface

---

## Tech Stack

* React (Vite)
* JavaScript (ES6)
* Tailwind CSS

---

## Concepts Covered

* useState with arrays and objects
* Controlled components for form handling
* Rendering lists using map()
* Updating state immutably
* Array methods such as filter() and reduce()
* Derived state for balance calculations
* Component-based architecture
* Props and lifting state up

---

## Project Structure

```
src/
 ├── components/
 │    ├── Balance.jsx
 │    ├── TransactionList.jsx
 │    ├── TransactionItem.jsx
 │    └── AddTransactionForm.jsx
 ├── App.jsx
 ├── main.jsx
```

---

## How It Works

1. Users enter a description and amount.
2. Each transaction is stored as an object with id, description, and amount.
3. Transactions are added to an array in state.
4. The application calculates:

   * Total balance
   * Total income
   * Total expenses
5. Users can delete transactions, which updates the state dynamically.

---

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

---

## Future Enhancements

* Persist data using localStorage
* Integrate with Spring Boot backend (REST API)
* Add edit transaction functionality
* Add categories and filters
* Add charts for data visualization
* Add authentication and user accounts

---

## Author

* JAYAPRIYA R
