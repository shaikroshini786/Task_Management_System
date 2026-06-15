 import { useState, useEffect } from "react";
  import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import Users from "./pages/Users";
import AddTask from "./pages/AddTask";
import EditTask from "./pages/EditTask";
import TaskDetails from "./pages/TaskDetails";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const [darkMode, setDarkMode] = useState(false);

useEffect(() => {
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark") {
    setDarkMode(true);
    document.body.classList.add("dark");
  }
}, []);


const toggleTheme = () => {
  if (darkMode) {
    document.body.classList.remove("dark");
    localStorage.setItem("theme", "light");
    setDarkMode(false);
  } else {
    document.body.classList.add("dark");
    localStorage.setItem("theme", "dark");
    setDarkMode(true);
  }
};

  return (

    
    <BrowserRouter>

    <button className="theme-btn" onClick={toggleTheme}>
  {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
</button>

      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
          
        />
        <Route
  path="/tasks"
  element={
    <ProtectedRoute>
      <Tasks />
    </ProtectedRoute>
  }
/>

 <Route
  path="/users"
  element={
    <ProtectedRoute>
      {JSON.parse(localStorage.getItem("user"))?.role === "Admin" ? (
        <Users />
      ) : (
        <Navigate to="/dashboard" />
      )}
    </ProtectedRoute>
  }
/>

<Route
  path="/add-task"
  element={
    <ProtectedRoute>
      <AddTask />
    </ProtectedRoute>
  }
/>

<Route
  path="/edit-task"
  element={
    <ProtectedRoute>
      <EditTask />
    </ProtectedRoute>
  }
/>

<Route
  path="/task-details"
  element={
    <ProtectedRoute>
      <TaskDetails />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );

}



export default App;