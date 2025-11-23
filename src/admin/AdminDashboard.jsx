import React, { useEffect, useState } from "react";
import { getQuestions, saveQuestions, getCurrentUser, logout } from "../utils/localstorage";
import { useNavigate, Link } from "react-router-dom";

const AdminDashboard = () => {
  const [questions, setQuestions] = useState([]);
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    setQuestions(getQuestions());
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Delete question?")) return;
    const updated = questions.filter(q => q.id !== id);
    saveQuestions(updated);
    setQuestions(updated);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="container">
      <div className="flex-between">
        <h2>Admin Dashboard</h2>
        <div>
          <span style={{marginRight:12}}>Hi, {user?.username}</span>
          <button className="btn btn-light" onClick={() => navigate("/add")}>Add Question</button>
          <button className="btn" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {questions.length === 0 ? (
        <div className="box">No questions yet. Add some!</div>
      ) : (
        questions.map((q) => (
          <div key={q.id} className="box question-admin">
            <div>
              <h4>{q.question}</h4>
              <div className="small">Answer: <strong>{q.answer}</strong></div>
            </div>
            <div className="admin-actions">
              <Link to={`/edit/${q.id}`} className="btn btn-light">Edit</Link>
              <button className="btn" onClick={() => handleDelete(q.id)}>Delete</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default AdminDashboard;
