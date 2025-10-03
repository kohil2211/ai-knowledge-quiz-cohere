import React from 'react';

export default function ProgressBar({ current, total }) {
  const pct = Math.round((current / total) * 100);
  return (
    <div className="mb-3">
      <div className="text-sm mb-1">{current}/{total}</div>
      <div className="w-full bg-gray-200 h-2 rounded">
        <div className="h-2 bg-indigo-600 rounded" style={{ width: pct+'%' }}></div>
      </div>
    </div>
  );
}
