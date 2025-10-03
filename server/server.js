import express from "express";
import cors from "cors";
import cohere from "cohere-ai";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Initialize Cohere
cohere.init("YOUR_COHERE_API_KEY");

// ✅ Route to generate quiz questions
app.post("/generate-quiz", async (req, res) => {
  try {
    const { topic } = req.body;

    const response = await cohere.generate({
      model: "command-r",
      temperature: 0.3,
      max_tokens: 800,
      prompt: `
You are a professional quiz creator.

Generate exactly 5 multiple-choice questions about the topic "${topic}".

Each question must:
- Be clear, factual, and related to ${topic}.
- Have exactly 4 answer options.
- Include one correct answer only.
- Avoid repetition or vague wording.

Return ONLY valid JSON in this exact format:

{
  "questions": [
    {
      "id": "1",
      "prompt": "Question text here",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctIndex": 0
    },
    ...
  ]
}

Example for topic 'Wellness':
{
  "id": "1",
  "prompt": "Which activity helps reduce stress?",
  "options": ["Skipping breakfast", "Meditation", "Yelling", "Ignoring work"],
  "correctIndex": 1
}
`,
    });

    const text = response.generations[0].text.trim();

    // ✅ Extract JSON safely
    const jsonStart = text.indexOf("{");
    const jsonEnd = text.lastIndexOf("}");
    const jsonStr = text.slice(jsonStart, jsonEnd + 1);

    const data = JSON.parse(jsonStr);
    res.json(data);
  } catch (error) {
    console.error("Error generating quiz:", error);
    res.status(500).json({ error: "Failed to generate quiz" });
  }
});

// ✅ Route to generate feedback based on score
app.post("/generate-feedback", async (req, res) => {
  try {
    const { topic, score, total } = req.body;

    const response = await cohere.generate({
      model: "command-r",
      temperature: 0.4,
      max_tokens: 150,
      prompt: `
You are an encouraging teacher.

Generate a short and motivating feedback message for a user who scored ${score}/${total} on a quiz about "${topic}".

Tone: friendly, helpful, and personalized.

Example outputs:
- "Excellent job! You’ve mastered key aspects of wellness."
- "Nice work! You understand the basics, but review stress management for improvement."
- "Don’t worry — keep practicing mindfulness and you’ll improve soon!"
`,
    });

    const feedback = response.generations[0].text.trim();
    res.json({ feedback });
  } catch (error) {
    console.error("Error generating feedback:", error);
    res.status(500).json({ error: "Failed to generate feedback" });
  }
});

// ✅ Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
