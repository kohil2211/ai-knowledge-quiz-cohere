import React, { useState } from 'react';
import TopicSelection from './components/TopicSelection';
import QuizScreen from './components/QuizScreen';

export default function App(){
  const [topic, setTopic] = useState(null);
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        {!topic ? <TopicSelection onStart={setTopic} /> : <QuizScreen topic={topic} onRestart={() => setTopic(null)} />}
      </div>
    </div>
  );
}
