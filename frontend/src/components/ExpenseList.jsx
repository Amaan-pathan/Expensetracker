import React from "react";
import { deleteExpense } from "../api/api";

const ExpenseList = ({ expenses, refreshDashboard }) => {
  const handleDelete = async (id) => {
    await deleteExpense(id);
    refreshDashboard();
  };

  return (
    <div className="expense-list">
      <h3>📜 Expense List</h3>
      {expenses.length === 0 ? <p>No expenses</p> : null}
      <ul>
        {expenses.map((e) => (
          <li key={e.id}>
            {e.category} - ₹{e.amount} - {new Date(e.date).toLocaleDateString()}
            <button onClick={() => handleDelete(e.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ExpenseList;
