import React, { useState } from "react";

export default function Home({ onStart }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please enter name and email!");
      return;
    }
    onStart(name, email);
  };

  return (
    <div className="card shadow p-4" style={{ width: "24rem" }}>
      <h3 className="text-center mb-3">Welcome to 🎯 QuizApp</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Start Quiz
        </button>
      </form>
    </div>
  );
}