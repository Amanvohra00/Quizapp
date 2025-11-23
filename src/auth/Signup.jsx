import React, { useState } from "react";
import { getUsers, saveUsers } from "../utils/localstorage";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [form, setForm] = useState({ username: "", password: "", role: "student" });
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!form.username || !form.password)
      return alert("Enter username and password");

    const users = getUsers();
    if (users.find((u) => u.username === form.username))
      return alert("Username already exists");

    users.push(form);
    saveUsers(users);
    alert("Signup successful! Please login.");
    navigate("/login");
  };

  return (
    <div className="box center auth-box">
      <h2 className="auth-title">Create Account</h2>

      <div className="input-group">
        <label>Username</label>
        <input
          placeholder="Choose username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
      </div>

      <div className="input-group">
        <label>Password</label>
        <input
          placeholder="Choose password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
      </div>

      <div className="input-group">
        <label>Role</label>
        <select
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="student">Student</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <button className="btn" onClick={handleSignup}>Signup</button>
    </div>
  );
};

export default Signup;
