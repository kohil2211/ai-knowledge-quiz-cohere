import React, { useEffect, useState } from 'react';
import { generateQuiz } from '../services/aiService';
import QuestionCard from './QuestionCard';
import ProgressBar from './ProgressBar';
import QuizNavigation from './QuizNavigation';
import QuizResult from './QuizResult';


export default function QuizScreen({ topic, onRestart }) {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    let mounted = true;
    async function fetchQ() {
      setLoading(true);
      try {
        const qs = await generateQuiz(topic);
        if (mounted) setQuestions(qs);
      } catch (e) {
        console.error(e);
        if (mounted) setQuestions([]);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchQ();
    return () => { mounted = false; };
  }, [topic]);

  if (loading) return <div className="card text-center">Generating quiz…</div>;
  if (!questions.length) return <div className="card text-center">No questions available. <button onClick={onRestart} className="mt-3 px-4 py-2 bg-gray-100 rounded">Back</button></div>;

  const current = questions[index];

  function selectOption(optIdx) {
    setAnswers(prev => ({ ...prev, [current.id]: optIdx }));
  }

  function next() { if (index < questions.length -1) setIndex(index+1); }
  function prev() { if (index > 0) setIndex(index-1); }

  const completed = Object.keys(answers).length === questions.length;

  if (completed) {
    const score = questions.reduce((acc,q) => acc + ((answers[q.id] === q.correctIndex) ? 1 : 0), 0);
    return <QuizResult score={score} total={questions.length} onRestart={onRestart} />;
  }

  return (
    <div className="card mx-auto">
      <h2 className="text-lg font-semibold mb-2">Topic: {topic}</h2>
      <ProgressBar current={index+1} total={questions.length} />
      <QuestionCard question={current} selected={answers[current.id]} onSelect={selectOption} />
      <QuizNavigation onPrev={prev} onNext={next} disablePrev={index===0} disableNext={index===questions.length-1} />
    </div>
  );
}
