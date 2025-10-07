import React, { useState } from "react";
import { addExpense } from "../api/api";

const AddExpense = ({ refreshDashboard }) => {
  const [expense, setExpense] = useState({ amount: "", category: "", date: "" });

  const handleChange = (e) => setExpense({ ...expense, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    await addExpense({ ...expense, amount: parseFloat(expense.amount) });
    setExpense({ amount: "", category: "", date: "" });
    refreshDashboard();
  };

  return (
    <div className="form-box">
      <h3>➕ Add Expense</h3>
      <input name="amount" type="number" placeholder="Amount" value={expense.amount} onChange={handleChange} />
      <input name="category" placeholder="Category" value={expense.category} onChange={handleChange} />
      <input name="date" type="date" value={expense.date} onChange={handleChange} />
      <button onClick={handleSubmit}>Add Expense</button>
    </div>
  );
};

export default AddExpense;
