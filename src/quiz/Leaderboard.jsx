import React from "react";

export default function Leaderboard() {
  const scores = JSON.parse(localStorage.getItem("leaderboard")) || [];

  return (
    <div className="apple-card">
      <h2 className="apple-title">🏆 Leaderboard</h2>

      {scores.length === 0 ? (
        <p className="empty-text">No scores yet</p>
      ) : (
        <ul className="leader-list">
          {scores
            .sort((a, b) => b.score - a.score)
            .map((item, index) => (
              <li key={index}>
                <span>{index + 1}. {item.name}</span>
                <strong>{item.score}</strong>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}
