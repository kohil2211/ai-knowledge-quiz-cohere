import React from 'react';

export default function QuizResult({ score, total, onRestart }) {
  const pct = Math.round((score/total)*100);
  const message = pct === 100 ? 'Perfect!' : pct >= 80 ? 'Great job!' : pct >= 50 ? 'Nice effort!' : 'Keep practicing!';
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-2">Your Score</h2>
      <div className="text-4xl font-extrabold mb-2">{score}/{total}</div>
      <p className="mb-4">{message}</p>
      <div className="flex justify-center gap-3">
        <button onClick={onRestart} className="px-4 py-2 bg-gray-100 rounded">Back to Topics</button>
      </div>
    </div>
  );
}
