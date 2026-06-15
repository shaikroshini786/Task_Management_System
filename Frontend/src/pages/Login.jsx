import "./Login.css";

import { useState } from "react";

import { useNavigate } from "react-router-dom";

import API from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/login", {
        email,
        password,
      });

       

        localStorage.setItem(
  "token",
  response.data.token
);

localStorage.setItem(
  "user",
  JSON.stringify(response.data.user)
);

console.log(response.data);

navigate("/dashboard");

    } catch (error) {
      console.log(error.response?.data);
      alert("Login Failed!");
    }
  };

   return (
    

  <div className="login-page">

    <div className="particle p1"></div>
<div className="particle p2"></div>
<div className="particle p3"></div>

    <div className="login-wrapper">

      <div className="left-panel">
        <h1 className="login-title">
          📋 Task Management System
        </h1>

        <p className="mt-4">
          Manage your work efficiently and stay productive.
        </p>

        <div className="feature">
          ✅ Manage Tasks
        </div>

        <div className="feature">
          ✅ Track Progress
        </div>

        <div className="feature">
          ✅ Organize Teams
        </div>

        <div className="feature">
          ✅ Complete Projects Faster
        </div>
      </div>

      <div className="right-panel">
        <h2 className="text-center mb-4">
          Welcome to Your Workspace
        </h2>

        <form onSubmit={handleLogin}>

          <div className="mb-3">
            <label>Email</label>

            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Password</label>

            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary login-btn"
          >
            Login
          </button>

        </form>
      </div>

    </div>

  </div>
);
}

export default Login;