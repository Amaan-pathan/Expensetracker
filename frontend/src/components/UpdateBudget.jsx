import React, { useState } from "react";
import { updateBudget } from "../api/api";

const UpdateBudget = ({ refreshDashboard }) => {
  const [totalBudget, setTotalBudget] = useState("");

  const handleSubmit = async () => {
    await updateBudget(parseFloat(totalBudget));
    setTotalBudget("");
    refreshDashboard();
  };

  return (
    <div className="form-box">
      <h3>⚙️ Update Budget</h3>
      <input type="number" placeholder="New Budget" value={totalBudget} onChange={(e) => setTotalBudget(e.target.value)} />
      <button onClick={handleSubmit}>Update</button>
    </div>
  );
};

export default UpdateBudget;
