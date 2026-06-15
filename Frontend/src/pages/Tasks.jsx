import "./Tasks.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
 import API from "../services/api";
 import Sidebar from "../components/Sidebar";

function Tasks() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [status, setStatus] = useState("Pending");
  const [priority, setPriority] = useState("Medium");
  const [editId, setEditId] = useState(null);
  const [dueDate, setDueDate] = useState("");
  const [users, setUsers] = useState([]);
  const [assignedUserId, setAssignedUserId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [filterPriority, setFilterPriority] = useState("All");

  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      let allTasks = response.data;

      // Employee sees only assigned tasks
      if (user.role !== "Admin") {
        allTasks = allTasks.filter(
          (task) => task.assigned_user_id === user.id
        );
      }

      setTasks(allTasks);
    } catch (error) {
      console.log(error);
    }
  };

  // Fetch users for assignment
  const fetchUsers = async () => {
    try {
      const response = await API.get("/users");
      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await API.put(`/tasks/${editId}`, {
          title,
          description,
          status,
          priority,
          assigned_user_id: assignedUserId,
          start_date: startDate,
          due_date: dueDate,
        });
        alert("Task Updated Successfully");
        setEditId(null);
      } else {
        await API.post("/tasks", {
          title,
          description,
          status,
          priority,
          assigned_user_id: assignedUserId,
          start_date: startDate,
          due_date: dueDate,
        });
        alert("Task Added Successfully");
      }

      setTitle("");
      setDescription("");
      setStatus("Pending");
      setPriority("Medium");
      setDueDate("");
      setAssignedUserId("");
      setStartDate("");

      fetchTasks();
    } catch (error) {
      console.log(error);
      alert("Operation Failed");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await API.delete(`/tasks/${id}`);
      alert("Task Deleted Successfully");
      fetchTasks();
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };

   return (
  <>
    <Sidebar />

    <div className="task-container">

      <h2 className="task-title">Task Management</h2>

       

      {user.role === "Admin" && (
        <form onSubmit={handleSubmit} className="card p-4 mb-4 task-form">

          <div className="mb-3">
            <label className="form-label">Title</label>
            <input
              type="text"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Description</label>
            <textarea
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Assign Employee</label>
            <select
              className="form-select"
              value={assignedUserId}
              onChange={(e) => setAssignedUserId(e.target.value)}
            >
              <option value="">Select Employee</option>

              {users
                .filter((u) => u.role === "Employee")
                .map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.full_name}
                  </option>
                ))}
            </select>
          </div>

          <div className="mb-3">
            <label>Status</label>
            <select
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Priority</label>
            <select
              className="form-select"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="mb-3">
            <label>Start Date</label>
            <input
              type="date"
              className="form-control"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Due Date</label>
            <input
              type="date"
              className="form-control"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-success">
            {editId ? "Update Task" : "Add Task"}
          </button>

        </form>
      )}

      <input
        className="form-control mb-3"
        type="text"
        placeholder="Search task by title..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="table-responsive">
        <table className="table table-bordered table-striped">

          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Description</th>
              <th>Assigned To</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Start Date</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tasks
              .filter((task) =>
                task.title
                  .toLowerCase()
                  .includes(searchTerm.toLowerCase())
              )
              .map((task) => (
                <tr key={task.id}>

                  <td>{task.id}</td>
                  <td>{task.title}</td>
                  <td>{task.description}</td>
                  <td>{task.assigned_employee || "Not Assigned"}</td>
                  <td>{task.status}</td>
                  <td>{task.priority}</td>
                  <td>{task.start_date?.split("T")[0] || "Not Set"}</td>
                  <td>{task.due_date?.split("T")[0] || "Not Set"}</td>

                  <td>
                    {user.role === "Admin" ? (
                      <>
                        <button
                          className="btn btn-primary btn-sm me-2"
                          onClick={() => {
                            setTitle(task.title);
                            setDescription(task.description);
                            setStatus(task.status);
                            setPriority(task.priority);
                            setAssignedUserId(task.assigned_user_id || "");
                            setStartDate(
                              task.start_date?.split("T")[0] || ""
                            );
                            setDueDate(
                              task.due_date?.split("T")[0] || ""
                            );
                            setEditId(task.id);
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(task.id)}
                        >
                          Delete
                        </button>
                      </>
                    ) : (
                      <span className="text-success fw-bold">
                        Assigned Task
                      </span>
                    )}
                  </td>

                </tr>
              ))}
          </tbody>

        </table>
      </div>

    </div>
  </>
);
}

export default Tasks;