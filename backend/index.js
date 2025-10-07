const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("./generated/prisma");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || "dev_insecure_secret";
const PORT = process.env.PORT || 3000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: FRONTEND_ORIGIN,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// =====================
// Auth Routes
// =====================

app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Fill all details" });
    }
    const newUser = await prisma.user.create({
      data: { name, email, password },
    });
    // create initial budget
    await prisma.budget.create({
      data: { userId: newUser.id, totalBudget: 0, usedAmount: 0 },
    });
    res.status(201).json({ message: "User created successfully", user: newUser });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Error creating user" });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Fill all details" });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ message: "User not found" });
    if (user.password !== password)
      return res.status(400).json({ message: "Incorrect password" });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "1h" });
    res.json({ message: "Login Successful", token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Error logging in", error: error.message });
  }
});
app.get("/",async (req,res)=>{
  const data= await prisma.user.findMany()
  res.send(data)
})

// =====================
// Auth Middleware
// =====================
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Unauthorized" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; // {id, email}
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// =====================
// Dashboard Routes
// =====================

// Get dashboard data (user info, budget, expenses)
app.get("/dashboard", authMiddleware, async (req, res) => {
  const userId = req.user.id;

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        name: true,
        budgets: true,
        expenses: true,
      },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    const budget = user.budgets[0] || { totalBudget: 0, usedAmount: 0 };
    const balance = budget.totalBudget - budget.usedAmount;

    res.json({
      name: user.name,
      budget: { ...budget, balance },
      expenses: user.expenses,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching dashboard" });
  }
});

// Add new expense
app.post("/expense", authMiddleware, async (req, res) => {
  const { amount, category, date, description } = req.body;
  const userId = req.user.id;

  try {
    const expense = await prisma.expense.create({
      data: { amount, category, date: new Date(date), description, userId },
    });

    // Update budget usedAmount
    const budget = await prisma.budget.findFirst({ where: { userId } });
    if (budget) {
      await prisma.budget.update({
        where: { id: budget.id },
        data: { usedAmount: budget.usedAmount + amount },
      });
    }

    res.status(201).json({ message: "Expense added", expense });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error adding expense" });
  }
});

// Update budget
// app.put("/budget", authMiddleware, async (req, res) => {
//   const { totalBudget } = req.body;
//   const userId = req.user.id;


//   try {
//     const budget = await prisma.budget.findFirst({ where: { userId } });
//     console.log(budget)
//     if (!budget) return res.status(404).json({ message: "Budget not found" });

//     const updatedBudget = await prisma.budget.update({
//       where: { id: budget.id },
//       data: { totalBudget },
//     });

//     res.json({ message: "Budget updated", budget: updatedBudget });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Error updating budget" });
//   }
// });
app.put("/budget", authMiddleware, async (req, res) => {
  const { totalBudget } = req.body;
  const userId = req.user.id;

  try {
    let budget = await prisma.budget.findFirst({ where: { userId } });

    // ✅ If budget doesn't exist, create it
    if (!budget) {
      budget = await prisma.budget.create({
        data: { userId, totalBudget, usedAmount: 0 },
      });
      return res.json({ message: "Budget created", budget });
    }

    const updatedBudget = await prisma.budget.update({
      where: { id: budget.id },
      data: { totalBudget },
    });

    res.json({ message: "Budget updated", budget: updatedBudget });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error updating budget" });
  }
});

// Delete an expense (optional)
app.delete("/expense/:id", authMiddleware, async (req, res) => {
  const expenseId = parseInt(req.params.id);
  const userId = req.user.id;

  try {
    const expense = await prisma.expense.findUnique({ where: { id: expenseId } });
    if (!expense || expense.userId !== userId)
      return res.status(404).json({ message: "Expense not found" });

    await prisma.expense.delete({ where: { id: expenseId } });

    // Update budget usedAmount
    const budget = await prisma.budget.findFirst({ where: { userId } });
    if (budget) {
      await prisma.budget.update({
        where: { id: budget.id },
        data: { usedAmount: budget.usedAmount - expense.amount },
      });
    }

    res.json({ message: "Expense deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error deleting expense" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
