import React, { useState } from "react";
import Home from "./Component/Home";
import Quiz from "./Component/Quiz";
import Result from "./Component/Result";

export default function App() {
  const [step, setStep] = useState("home"); // home | quiz | result
  const [score, setScore] = useState(0);

  // New: store user info
  const [user, setUser] = useState({ name: "", email: "" });

  const handleStart = (name, email) => {
    setUser({ name, email });
    setStep("quiz");
  };

  const handleFinish = (finalScore) => {
    setScore(finalScore);
    setStep("result");
  };

  const handleRestart = () => {
    setUser({ name: "", email: "" });
    setScore(0);
    setStep("home");
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
        <div className="container">
          <span className="navbar-brand fw-bold">🎯 QuizApp</span>
        </div>
      </nav>

      {/* Content */}
      <div className="container mt-5 d-flex justify-content-center">
        {step === "home" && <Home onStart={handleStart} />}
        {step === "quiz" && <Quiz user={user} onFinish={handleFinish} />}
        {step === "result" && (
          <Result user={user} score={score} onRestart={handleRestart} />
        )}
      </div>
    </>
  );
}
