require("dotenv").config();
const express = require("express");
const cors = require("cors");

const db = require("./config/db");
const authRoutes = require("./auth/authRoutes");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => res.send("Task Management Backend Running"));

app.use(errorHandler);

app.listen(5000, () => console.log("Server running on port 5000"));