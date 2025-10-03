import React, { useState } from 'react';

export default function TopicSelection({ onStart }) {
  const [topic, setTopic] = useState('');
  return (
    <div className="card mx-auto">
      <h1 className="text-2xl font-bold mb-2">AI-Assisted Knowledge Quiz</h1>
      <p className="text-gray-600 mb-4">Enter a topic and the AI will generate 5 MCQs.</p>
      <input value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Wellness, Tech Trends" className="w-full border p-2 rounded mb-3" />
      <div className="flex gap-3">
        <button disabled={!topic} onClick={() => onStart(topic)} className="flex-1 bg-indigo-600 text-white p-2 rounded hover:scale-105">Start Quiz</button>
        <button onClick={() => { setTopic('Technology'); onStart('Technology'); }} className="px-3 py-2 border rounded">Demo</button>
      </div>
    </div>
  );
}
