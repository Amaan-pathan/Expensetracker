// const express = require("express");
// const cors = require("cors");
// const { PrismaClient } = require('./generated/prisma');
// const jwt = require("jsonwebtoken")

// const prisma = new PrismaClient()
// const app = express();
// app.use(express.json())

// const JWT_SECRET = "your_secret_key";


// app.use(
//   cors({
//     origin: "http://localhost:5173", // frontend URL
//     methods: ["GET","POST","PUT","DELETE","OPTIONS"],
//     credentials: true,
//     allowedHeaders: ["Content-Type", "Authorization"],
//   })
// );
// // =====================
// // Middleware: Authenticate
// // =====================
// const authenticateUser = (req, res, next) => {
//   const token = req.headers.authorization?.split(" ")[1]; // Bearer <token>
//   if (!token) return res.status(401).json({ error: "Unauthorized" });

//   try {
//     const decoded = jwt.verify(token, JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch (err) {
//     res.status(401).json({ error: "Invalid token" });
//   }
// };

// // =====================
// // Auth Routes
// // =====================

// app.post("/signup", async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password) {
//       return res.status(400).json({ message: "Fill all details" });
//     }

//     const newUser = await prisma.user.create({
//       data: {
//         name,
//         email,
//         password,
//       },
//     });

//     res.status(201).json({ message: "User created successfully", user: newUser });
//   } catch (error) {
//     console.error("Signup error:", error);
//     res.status(500).json({ message: "Error creating user" });
//   }
// });

// app.post("/login",async (req,res)=>{
//     try{
//         const {email,password} = req.body
//         if(!email || !password){
//             return res.status(400).json({"message":"Fill all details"})
//         }

//         const user = await prisma.user.findUnique({
//             where:{email}
//         })

//         if(!user){
//             return res.status(404).json({"message":"User not found"})
//         }

//         if(user.password!==password){
//             return res.status(400).json({"message":"Incorrect password"})
//         }

//         const token = jwt.sign({id:user.id,email:user.email},JWT_SECRET,{
//         expiresIn:"1h",});
//         res.json({"message":"Login Successful",token})
//     }catch(err){
//     console.error("Login error:", error);
//     res.status(500).json({ message: "Error logging in", error: error.message });
//     }
// })

// // =====================
// // User Budget Routes
// // =====================

// // Get dashboard data (budget + expenses)
// app.get("/dashboard", authenticateUser, async (req, res) => {
//   try {
//     const user = await prisma.user.findUnique({
//       where: { id: req.user.id },
//       include: { expenses: true },
//     });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const totalSpent = user.expenses.reduce((sum, e) => sum + e.amount, 0);
//     const remainingBudget = (user.monthlyBudget || 0) - totalSpent;

//     res.json({
//       name: user.name,
//       monthlyBudget: user.monthlyBudget || 0,
//       totalSpent,
//       remainingBudget,
//       expenses: user.expenses,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to fetch dashboard" });
//   }
// });

// // Update monthly budget
// app.put("/user/budget", authenticateUser, async (req, res) => {
//   try {
//     const { monthlyBudget } = req.body;
//     if (monthlyBudget == null) return res.status(400).json({ message: "Budget is required" });

//     const updated = await prisma.user.update({
//       where: { id: req.user.id },
//       data: { monthlyBudget },
//     });

//     res.json({ message: "Budget updated", monthlyBudget: updated.monthlyBudget });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to update budget" });
//   }
// });

// // =====================
// // Expense Routes
// // =====================

// // Add expense
// // app.post("/expenses", authenticateUser, async (req, res) => {
// //   try {
// //     const { amount, category, date, description } = req.body;
// //     if (!amount || !category || !date) return res.status(400).json({ message: "Fill all required fields" });

// //     const expense = await prisma.expense.create({
// //       data: {
// //         amount,
// //         category,
// //         date: new Date(date),
// //         description,
// //         userId: req.user.id,
// //       },
// //     });
// //     res.json({ message: "Expense added", expense });
// //   } catch (err) {
// //     console.error(err);
// //     res.status(500).json({ message: "Failed to add expense" });
// //   }
// // });

// app.post("/expenses/add", authenticateUser, async (req, res) => {
//   try {
//     const { amount, category, date, description } = req.body;
//     const expense = await prisma.expense.create({
//       data: {
//         amount,
//         category,
//         date: new Date(date), // ensure valid date
//         description,
//         userId: req.user.id, // taken from token
//       },
//     });
//     res.json(expense);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Error creating expense" });
//   }
// });


// // Update expense
// app.put("/expenses/:id", authenticateUser, async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { amount, category, date, description } = req.body;

//     const updated = await prisma.expense.update({
//       where: { id: parseInt(id) },
//       data: { amount, category, date: new Date(date), description },
//     });
//     res.json({ message: "Expense updated", expense: updated });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to update expense" });
//   }
// });

// // Delete expense
// app.delete("/expenses/:id", authenticateUser, async (req, res) => {
//   try {
//     const { id } = req.params;
//     await prisma.expense.delete({ where: { id: parseInt(id) } });
//     res.json({ message: "Expense deleted" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Failed to delete expense" });
//   }
// });


// app.listen(3000,()=>{
//     console.log("server is running")
// })


// previous code

const express = require("express");
const cors = require("cors");
const { PrismaClient } = require("./generated/prisma");
const jwt = require("jsonwebtoken");

const prisma = new PrismaClient();
const app = express();
app.use(express.json());

const JWT_SECRET = "your_secret_key";

app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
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
// app.get("/dashboard", authMiddleware, async (req, res) => {
//   const userId = req.user.id;

//   try {
//     const user = await prisma.user.findUnique({
//       where: { id: userId },
//       select: {
//         name: true,
//         budgets: true,
//         expenses: true,
//       },
//     });

//     if (!user) return res.status(404).json({ message: "User not found" });

//     const budget = user.budgets[0] || { totalBudget: 0, usedAmount: 0 };
//     const balance = budget.totalBudget - budget.usedAmount;

//     res.json({
//       name: user.name,
//       budget: { ...budget, balance },
//       expenses: user.expenses,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Error fetching dashboard" });
//   }
// });
app.get("/dashboard", authMiddleware, async (req, res) => {
  const userId = req.user.id;

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        name: true,
        budget: true,
        expenses: true,
      },
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    const usedAmount = user.expenses.reduce((sum, e) => sum + e.amount, 0);
    const totalBudget = user.budget ? user.budget.totalBudget : 0;
    const balance = totalBudget - usedAmount;

    res.json({
      name: user.name,
      budget: { totalBudget, usedAmount, balance },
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

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
