import React, { useState } from "react";
import QuizQuestion from "./QuizQuestion";

const questions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Cascading Simple Sheets",
      "Cars SUVs Sailboats",
    ],
    answer: "Cascading Style Sheets",
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hypertext Markup Language",
      "Hyper Tool Multi Language",
      "Home Tool Markup Language",
      "Hyperlinking Text Management Language",
    ],
    answer: "Hypertext Markup Language",
  },
  {
    question: "Which language is primarily used for web development?",
    options: ["C++", "Python", "JavaScript", "Java"],
    answer: "JavaScript",
  },
  {
    question: "Which programming language is known for its use in data science and machine learning?",
    options: ["Python", "C#", "Ruby", "Go"],
    answer: "Python",
  },
  {
    question: "Which language is commonly used for building Android apps?",
    options: ["Java", "Swift", "C", "PHP"],
    answer: "Java",
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Trainer Marking Language",
      "Hyper Text Markup Language",
      "Hyper Text Marketing Language",
      "Hyper Tool Multi Language"
    ],
    answer: "Hyper Text Markup Language",
  },
  {
    question: "Which language is mainly used for iOS app development?",
    options: ["Java", "Swift", "Kotlin", "Dart"],
    answer: "Swift",
  },
  {
    question: "Which programming language is known as the backbone of the web?",
    options: ["Python", "C#", "JavaScript", "Rust"],
    answer: "JavaScript",
  },
  {
    question: "Which language is popular for system programming and game engines?",
    options: ["Java", "C++", "Ruby", "PHP"],
    answer: "C++",
  },
  {
    question: "Which of these is a statically typed language?",
    options: ["Python", "Java", "JavaScript", "PHP"],
    answer: "Java",
  },
  {
    question: "Which language introduced the concept of OOP (Object-Oriented Programming)?",
    options: ["C++", "Smalltalk", "Python", "Java"],
    answer: "Smalltalk",
  },
  {
    question: "Which scripting language is primarily used for server-side web development?",
    options: ["PHP", "CSS", "HTML", "TypeScript"],
    answer: "PHP",
  },
];


export default function Quiz({ onFinish }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (selected) => {
    if (selected === questions[current].answer) {
      setScore(score + 1);
    }
    const next = current + 1;
    if (next < questions.length) {
      setCurrent(next);
    } else {
      onFinish(score + (selected === questions[current].answer ? 1 : 0));
    }
  };

  return (
    <div className="card shadow p-4 rounded-4 w-75">
      <h4 className="mb-3">
        Question {current + 1} / {questions.length}
      </h4>
     <QuizQuestion data={questions[current]} onAnswer={handleAnswer} />
    </div>
  );
}