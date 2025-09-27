
export async function generateTest(subjectsWithWeights, numQuestions=10){
  const r = await fetch('http://localhost:8000/generate-test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({subjectsWithWeights,numQuestions})});
  return r.json();
}
export async function evaluateTest(payload){
  const r = await fetch('http://localhost:8000/evaluate-test',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  return r.json();
}
export async function chat(prompt){
  const r = await fetch('http://localhost:8000/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({prompt})});
  return r.json();
}
