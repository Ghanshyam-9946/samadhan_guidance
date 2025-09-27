
import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import path from "path";
import fs from "fs";

const app = express();
const PORT = process.env.PORT || 8000;
app.use(cors());
app.use(express.json());

// Simple question bank (expandable)
const QUESTION_BANK = [
  { id: 1, subject: "Biology", question: "What is the powerhouse of the cell?", options: ["Nucleus","Mitochondria","Ribosome","Golgi apparatus"], answer: 1 },
  { id: 2, subject: "Biology", question: "Which macromolecule is the main component of cell membranes?", options: ["Protein","Carbohydrate","Lipid","Nucleic acid"], answer: 2 },
  { id: 3, subject: "Mathematics", question: "What is the derivative of x^2?", options: ["2x","x","x^2","1"], answer: 0 },
  { id: 4, subject: "Mathematics", question: "Solve: 2x + 3 = 7", options: ["x=2","x=5","x=1","x=3"], answer: 0 },
  { id: 5, subject: "Social Science", question: "What is the capital of France?", options: ["Paris","Berlin","Rome","Madrid"], answer: 0 },
  { id: 6, subject: "Physics", question: "What is the SI unit of force?", options: ["Newton","Joule","Watt","Pascal"], answer: 0 },
  { id: 7, subject: "Chemistry", question: "pH value below 7 indicates?", options: ["Neutral","Acidic","Basic","Alkaline"], answer: 1 },
  { id: 8, subject: "Computer Science", question: "What does HTML stand for?", options: ["Hyperlinks and Text Markup Language","HyperText Markup Language","Home Tool Markup Language","Hyperlinking Text Mark Language"], answer: 1 },
  // add more questions as needed
];

function weightedSample(subjectsWithWeights, count) {
  const pool = [];
  subjectsWithWeights.forEach(({subject, weight})=>{
    const items = QUESTION_BANK.filter(q=>q.subject === subject);
    for (let i=0;i<weight;i++) {
      items.forEach(it => pool.push(it));
    }
  });
  // shuffle and pick
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const picked = [];
  const seen = new Set();
  for (let i=0;i<pool.length && picked.length<count;i++) {
    const it = pool[i];
    if (!seen.has(it.id)) { picked.push(it); seen.add(it.id); }
  }
  return picked;
}

// Generate test endpoint
app.post("/generate-test", (req, res) => {
  try {
    const { subjectsWithWeights, numQuestions = 10 } = req.body;
    // subjectsWithWeights: [{subject:'Biology', weight:50}, ...]
    // Normalize weights to counts
    const totalWeight = subjectsWithWeights.reduce((s,a)=>s+a.weight,0) || 100;
    const counts = subjectsWithWeights.map(s => ({ subject: s.subject, count: Math.max(1, Math.round((s.weight/totalWeight)*numQuestions)) }));
    // Build a weighted list where each subject appears 'count' times
    const weighted = [];
    counts.forEach(c => {
      for (let i=0;i<c.count;i++) weighted.push({subject: c.subject, weight: 1});
    });
    const questions = weightedSample(weighted, numQuestions);
    // strip answer when sending to frontend
    const clientQs = questions.map(q=> ({ id: q.id, subject: q.subject, question: q.question, options: q.options }));
    res.json({ questions: clientQs, correctMap: Object.fromEntries(questions.map(q=>[q.id,q.answer])) });
  } catch (err) {
    console.error(err);
    res.status(500).json({error: "failed to generate test"});
  }
});

// Evaluate test answers and produce basic recommendations and call Ollama for reflection analysis
app.post("/evaluate-test", async (req, res) => {
  try {
    const { answers, correctMap, reflection, profile } = req.body;
    // answers: {questionId: selectedIndex}
    // compute score per subject
    const subjectScores = {};
    let totalCorrect = 0;
    let total = 0;
    Object.entries(correctMap).forEach(([qid, correctIdx])=>{
      total += 1;
      const userAns = answers[qid];
      const q = QUESTION_BANK.find(x=>x.id==qid);
      const subject = q ? q.subject : "General";
      if (!subjectScores[subject]) subjectScores[subject] = { correct:0, total:0 };
      subjectScores[subject].total += 1;
      if (userAns !== undefined && userAns === correctIdx) {
        subjectScores[subject].correct += 1;
        totalCorrect += 1;
      }
    });
    // basic rule-based recommendation
    const subjectPercents = Object.fromEntries(Object.entries(subjectScores).map(([sub,st])=>[sub, Math.round((st.correct/st.total)*100)]));
    let recommendedStream = "General studies";
    // naive mapping
    if ((subjectPercents["Mathematics"] || 0) >= 60 || (subjectPercents["Computer Science"]||0) >= 60) {
      recommendedStream = "STEM (Math/CS)";
    } else if ((subjectPercents["Biology"] || 0) >= 60 || (subjectPercents["Chemistry"]||0) >= 60) {
      recommendedStream = "Biology / Life Sciences";
    } else if ((subjectPercents["Social Science"] || 0) >= 60) {
      recommendedStream = "Humanities / Social Sciences";
    }

    // Use Ollama to analyze reflection and produce personalized guidance
    const ollamaPrompt = `You are a career guidance assistant. Profile: ${JSON.stringify(profile)}. Reflection: ${reflection}. Scores by subject: ${JSON.stringify(subjectPercents)}. Based on this, suggest 3 suitable academic streams and 5 potential career paths with brief reasons.`;

    let ollamaResult = null;
    try {
      const r = await fetch("http://localhost:11434/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gemma3:1b",
          prompt: ollamaPrompt,
          stream: false
        })
      });
      const jr = await r.json();
      // The Ollama API returns 'choices' or 'response' depending on version; attempt to extract text
      ollamaResult = jr?.text || jr?.choices?.[0]?.message?.content || JSON.stringify(jr);
    } catch (e) {
      console.warn("Ollama call failed:", e.message);
      ollamaResult = "Ollama analysis unavailable (server may not be running).";
    }

    res.json({
      totalScorePercent: Math.round((totalCorrect/total)*100),
      subjectPercents,
      recommendedStream,
      aiAnalysis: ollamaResult
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({error: "failed to evaluate test"});
  }
});

// Simple proxy/chat endpoint to leverage Ollama directly from frontend if needed
app.post("/chat", async (req, res) => {
  try {
    const { prompt } = req.body;
    const r = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "gemma3:1b", prompt, stream: false })
    });
    const jr = await r.json();
    const text = jr?.text || jr?.choices?.[0]?.message?.content || JSON.stringify(jr);
    res.json({ text });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Ollama not reachable" });
  }
});

// Serve static frontend in production (if built)
const buildDir = path.join(process.cwd(), "dist");
if (fs.existsSync(buildDir)) {
  app.use(express.static(buildDir));
  app.get("*", (req,res)=> res.sendFile(path.join(buildDir, "index.html")));
}

app.listen(PORT, ()=> console.log(`Backend running on http://localhost:${PORT}`));
