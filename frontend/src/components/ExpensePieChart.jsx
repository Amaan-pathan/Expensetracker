import React, { useMemo } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#845EC2", "#D65DB1", "#FF6F91", "#FFC75F", "#2C73D2"];

const ExpensePieChart = ({ expenses }) => {
  const data = useMemo(() => {
    const categoryToTotal = new Map();
    expenses.forEach((exp) => {
      const key = exp.category || "Uncategorized";
      const prev = categoryToTotal.get(key) || 0;
      categoryToTotal.set(key, prev + Number(exp.amount || 0));
    });
    return Array.from(categoryToTotal.entries()).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  if (!data.length) {
    return (
      <div className="chart-card">
        <h3>Spending by Category</h3>
        <p>No expenses yet</p>
      </div>
    );
  }

  return (
    <div className="chart-card">
      <h3>Spending by Category</h3>
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={110} label>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(val) => `₹${val}`} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ExpensePieChart;


