import React from "react";

export default function QuizQuestion({ data, onAnswer }) {
  return (
    <div>
      <h5 className="mb-4">{data.question}</h5>
      <div className="d-grid gap-3">
        {data.options.map((opt, i) => (
          <button
            key={i}
            className="btn btn-outline-primary btn-lg"
            onClick={() => onAnswer(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}