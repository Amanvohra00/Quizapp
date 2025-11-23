import React from "react";
import { useNavigate } from "react-router-dom";
import { logout } from "../utils/localstorage";

const Result = () => {
  const navigate = useNavigate();
  const res = JSON.parse(localStorage.getItem("quiz_result"));

  if (!res) {
    return (
      <div className="box center">
        <h3>No result found</h3>
        <button className="btn" onClick={() => navigate("/quiz")}>Back to Quiz</button>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="box center">
      <h2>Quiz Completed 🎉</h2>
      <h3>{res.username}</h3>
      <p>Score: <strong>{res.score} / {res.total}</strong></p>
      <p>Percentage: <strong>{res.percentage}%</strong></p>
      <div className="row">
        <button className="btn" onClick={() => navigate("/quiz")}>Play Again</button>
        <button className="btn btn-light" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
};

export default Result;
