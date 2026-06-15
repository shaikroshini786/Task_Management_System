const taskModel = require("../models/taskModel");

const createTask = (req, res) => {
  const { title, description, status, priority, assigned_user_id, start_date, due_date } = req.body;
  if (!title) return res.status(400).json({ message: "Title is required" });

  taskModel.createTask(title, description, status || "Pending", priority || "Medium", assigned_user_id, start_date, due_date, (err) => {
    if (err) return res.status(500).json({ message: "Database Error" });
    res.status(201).json({ message: "Task Created Successfully" });
  });
};

const getAllTasks = (req, res) => {
  taskModel.getAllTasks((err, results) => {
    if (err) return res.status(500).json({ message: "Database Error" });
    res.json(results);
  });
};

const updateTask = (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority, assigned_user_id, start_date, due_date } = req.body;

  taskModel.updateTask(id, title, description, status, priority, assigned_user_id, start_date, due_date, (err) => {
    if (err) return res.status(500).json({ message: "Database Error" });
    res.json({ message: "Task Updated Successfully" });
  });
};

const deleteTask = (req, res) => {
  const { id } = req.params;
  taskModel.deleteTask(id, (err) => {
    if (err) return res.status(500).json({ message: "Database Error" });
    res.json({ message: "Task Deleted Successfully" });
  });
};

module.exports = { createTask, getAllTasks, updateTask, deleteTask };