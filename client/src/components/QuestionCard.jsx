import React from 'react';

export default function QuestionCard({ question, selected, onSelect }) {
  return (
    <div className="mt-4">
      <div className="mb-3 font-medium">{question.prompt}</div>
      <div className="space-y-2">
        {question.options.map((opt, i) => (
          <button key={i} onClick={() => onSelect(i)}
            className={`w-full text-left px-3 py-2 rounded-lg border ${selected===i ? 'bg-indigo-50 border-indigo-400' : 'border-gray-200'} hover:scale-102 transition`}>
            <span className="font-semibold mr-3">{String.fromCharCode(65+i)}</span>{opt}
          </button>
        ))}
      </div>
    </div>
  );
}
