 const user = JSON.parse(localStorage.getItem("user"));
 import "./Sidebar.css";
import { Link, useNavigate, useLocation } from "react-router-dom";

import {
  FaTachometerAlt,
  FaTasks,
  FaUsers,
  FaSignOutAlt
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  navigate("/");
};

  return (
    <div className="sidebar">
      <h2 className="logo">Task Manager</h2>

      <ul className="menu">
        <li className={location.pathname === "/dashboard" ? "active" : ""}>
          <Link to="/dashboard">
            <FaTachometerAlt className="icon" /> Dashboard
          </Link>
        </li>

        <li className={location.pathname === "/tasks" ? "active" : ""}>
          <Link to="/tasks">
            <FaTasks className="icon" /> Tasks
          </Link>
        </li>

          {user?.role === "Admin" && (
  <li className={location.pathname === "/users" ? "active" : ""}>
    <Link to="/users">
      <FaUsers className="icon" /> Users
    </Link>
  </li>
)}

        <li className="logout" onClick={handleLogout}>
          <FaSignOutAlt className="icon" /> Logout
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;