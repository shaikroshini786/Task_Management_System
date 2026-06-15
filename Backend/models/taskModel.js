const db = require("../config/db");

// Create Task
const createTask = (
  title,
  description,
  status,
  priority,
  assigned_user_id,
  start_date,
  due_date,
  callback
) => {
  const sql = `
    INSERT INTO tasks
    (
      title,
      description,
      status,
      priority,
      assigned_user_id,
      start_date,
      due_date
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      title,
      description,
      status,
      priority,
      assigned_user_id,
      start_date,
      due_date,
    ],
    callback
  );
};

// Get All Tasks
const getAllTasks = (callback) => {
  const sql = `
    SELECT
      tasks.*,
      users.full_name AS assigned_employee
    FROM tasks
    LEFT JOIN users
      ON tasks.assigned_user_id = users.id
  `;

  db.query(sql, callback);
};

// Update Task
const updateTask = (
  id,
  title,
  description,
  status,
  priority,
  assigned_user_id,
  start_date,
  due_date,
  callback
) => {
  const sql = `
    UPDATE tasks
    SET
      title = ?,
      description = ?,
      status = ?,
      priority = ?,
      assigned_user_id = ?,
      start_date = ?,
      due_date = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      title,
      description,
      status,
      priority,
      assigned_user_id,
      start_date,
      due_date,
      id,
    ],
    callback
  );
};

// Delete Task
const deleteTask = (id, callback) => {
  const sql = "DELETE FROM tasks WHERE id = ?";

  db.query(sql, [id], callback);
};

module.exports = {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask,
};