import "./Users.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
 
function Users() {
  const [users, setUsers] = useState([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [role, setRole] = useState("Employee");
  const [editId, setEditId] = useState(null);
  const [password, setPassword] = useState("");

  const user = JSON.parse(localStorage.getItem("user")); // Get logged-in user
  const navigate = useNavigate();

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const response = await API.get("/users");
      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add or update user (only Admin)
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (user.role !== "Admin") {
      alert("Only Admin can add or edit users");
      return;
    }

    try {
      if (editId) {
        await API.put(`/users/${editId}`, {
          full_name: fullName,
          email,
          mobile,
          role,
        });
        alert("User Updated Successfully");
        setEditId(null);
      } else {
         await API.post("/users", {
  full_name: fullName,
  email,
  mobile,
  role,
  password,
});
        alert("User Added Successfully");
      }

      setFullName("");
      setEmail("");
      setMobile("");
      setRole("Employee");

      fetchUsers();
    } catch (error) {
      console.log(error);
      alert("Operation Failed");
    }
  };

  // Delete user (only Admin)
  const handleDelete = async (id) => {
    if (user.role !== "Admin") {
      alert("Only Admin can delete users");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/users/${id}`);
      alert("User Deleted Successfully");
      fetchUsers();
    } catch (error) {
      console.log(error);
      alert("Delete Failed");
    }
  };
 return (
  <>
    <Sidebar />

    <div className="users-container">
      <h2 className="page-title">Employee Management</h2>

       

      {user.role === "Admin" && (
        <form onSubmit={handleSubmit} className="card p-4 mb-4">

          <div className="mb-3">
            <label>Full Name</label>
            <input
              className="form-control"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input
              className="form-control"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Mobile</label>
            <input
              className="form-control"
              type="text"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              className="form-control"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label>Role</label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="Admin">Admin</option>
              <option value="Employee">Employee</option>
            </select>
          </div>

          <button type="submit" className="btn btn-success">
            {editId ? "Update User" : "Add User"}
          </button>

        </form>
      )}

      <div className="table-responsive">
        <table className="table table-bordered users-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Role</th>
              {user.role === "Admin" && <th>Actions</th>}
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.full_name}</td>
                <td>{u.email}</td>
                <td>{u.mobile}</td>
                <td>{u.role}</td>

                {user.role === "Admin" && (
                  
                  <td>

                     <button
    className="btn btn-info btn-sm me-2"
    onClick={() => {
      alert(
        `Name: ${u.full_name}
Email: ${u.email}
Mobile: ${u.mobile}
Role: ${u.role}`
      );
    }}
  >
    View
  </button>
                    <button
                      className="btn btn-primary btn-sm me-2"
                      onClick={() => {
                        setFullName(u.full_name);
                        setEmail(u.email);
                        setMobile(u.mobile);
                        setRole(u.role);
                        setEditId(u.id);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleDelete(u.id)}
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  </>
);
}
export default Users;