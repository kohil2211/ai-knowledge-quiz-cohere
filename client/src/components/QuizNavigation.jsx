import React from 'react';

export default function QuizNavigation({ onPrev, onNext, disablePrev, disableNext }) {
  return (
    <div className="flex justify-between mt-4">
      <button onClick={onPrev} disabled={disablePrev} className="px-4 py-2 bg-gray-100 rounded disabled:opacity-50">Previous</button>
      <button onClick={onNext} disabled={disableNext} className="px-4 py-2 bg-indigo-600 text-white rounded disabled:opacity-50">Next</button>
    </div>
  );
}
