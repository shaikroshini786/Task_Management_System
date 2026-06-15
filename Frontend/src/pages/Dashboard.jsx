
  import "./Dashboard.css";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../services/api";

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    inProgress: 0,
    completed: 0,
  });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await API.get("/tasks");
      let tasks = response.data;

      if (user.role !== "Admin") {
        tasks = tasks.filter((task) => task.assigned_user_id === user.id);
      }

      setStats({
        total: tasks.length,
        pending: tasks.filter((t) => t.status === "Pending").length,
        inProgress: tasks.filter((t) => t.status === "In Progress").length,
        completed: tasks.filter((t) => t.status === "Completed").length,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />
      <div className="dashboard-container">
        <h1 className="dashboard-title">Dashboard</h1>

         <h4>
  Welcome back, {user.full_name} 👋
</h4>

        <div className="stats-container">
          <div className="stat-card dashboard-total">
            <h3>Total Tasks</h3>
            <h1>{stats.total}</h1>
          </div>

          <div className="stat-card dashboard-pending">
            <h3>Pending</h3>
            <h1>{stats.pending}</h1>
          </div>

          <div className="stat-card dashboard-progress">
            <h3>In Progress</h3>
            <h1>{stats.inProgress}</h1>
          </div>

          <div className="stat-card dashboard-completed">
            <h3>Completed</h3>
            <h1>{stats.completed}</h1>
          </div>
        </div>

        <div className="action-buttons">
          <button
            className="btn btn-primary"
            onClick={() => navigate("/tasks")}
          >
            Manage Tasks
          </button>

          {user.role === "Admin" && (
            <button
              className="btn btn-success"
              onClick={() => navigate("/users")}
            >
              Manage Users
            </button>
          )}

          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;