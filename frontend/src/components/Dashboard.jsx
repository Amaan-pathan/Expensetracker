import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import ExpenseList from "./ExpenseList";
import AddExpense from "./AddExpense";
import UpdateBudget from "./UpdateBudget";
import { getDashboard } from "../api/api";
import ExpensePieChart from "./ExpensePieChart";

const Dashboard = () => {
  const [user, setUser] = useState(null);

  const fetchDashboard = async () => {
    try {
      const data = await getDashboard();
      setUser(data);
    } catch (err) {
      console.error("Dashboard fetch error:", err.message);
      window.location.href = "/login"; // redirect if unauthorized
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (!user) return <div>Loading...</div>;

  return (
    <div>
      <Navbar name={user.name} />
      <div className="budget-container">
        <div className="budget-card">
            <h3>Balance</h3>
        <p>₹{user.budget.balance}</p>
      </div>
    <div className="budget-card">
    <h3>Used</h3>
    <p>₹{user.budget.usedAmount}</p>
    </div>
    <div className="budget-card">
    <h3>Total Budget</h3>
    <p>₹{user.budget.totalBudget}</p>
  </div>
</div>

      <ExpensePieChart expenses={user.expenses} />
      <ExpenseList expenses={user.expenses} refreshDashboard={fetchDashboard} />
      <AddExpense refreshDashboard={fetchDashboard} />
      <UpdateBudget refreshDashboard={fetchDashboard} />
    </div>
  );
};

export default Dashboard;
