require("dotenv").config();
const express = require("express");
require("./config/db");

const userRoutes = require("./routes/userRoutes");
const groupRoutes = require("./routes/groupRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const balanceRoutes = require("./routes/balanceRoutes");

const app = express();
app.use(express.json());

app.get("/", (req,res)=> res.send("API Running"));

app.use("/users", userRoutes);
app.use("/groups", groupRoutes);
app.use("/groups", expenseRoutes);
app.use("/balances",balanceRoutes)

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));


