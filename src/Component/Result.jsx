import React from "react";

export default function Result({ score, onRestart }) {
  return (
    <div className="card shadow p-5 text-center rounded-4">
      <h2 className="mb-3">✅ Quiz Completed!</h2>
      <h3 className="mb-4">
        Your Score: <span className="text-success">{score}</span>
      </h3>
      <button className="btn btn-lg btn-success px-4" onClick={onRestart}>
        🔄 Restart Quiz
      </button>
    </div>
  );
}