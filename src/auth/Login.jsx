import React, { useState } from "react";
import { getUsers, saveCurrentUser } from "../utils/localstorage";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!form.username || !form.password) return alert("Enter username and password");
    const users = getUsers();
    const user = users.find(
      (u) => u.username === form.username && u.password === form.password
    );
    if (!user) return alert("Invalid credentials");
    saveCurrentUser(user);
    navigate(user.role === "admin" ? "/admin" : "/quiz");
  };

  return (
    <div className="box center auth-box">
      <h2 className="auth-title">Login</h2>

      <div className="input-group">
        <label>Username</label>
        <input
          placeholder="Enter username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
      </div>

      <div className="input-group">
        <label>Password</label>
        <input
          placeholder="Enter password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
      </div>

      <button className="btn" onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
