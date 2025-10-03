export async function generateQuiz(topic) {
  const resp = await fetch('http://localhost:4000/api/questions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic }),
  });
  if (!resp.ok) {
    const text = await resp.text();
    throw new Error('AI generation failed: ' + text);
  }
  const data = await resp.json();
  if (!data.questions || !Array.isArray(data.questions)) {
    throw new Error('AI returned invalid questions');
  }
  return data.questions;
}
