import dotenv from 'dotenv';
dotenv.config();
const key = process.env.OPENROUTER_API_KEY ? process.env.OPENROUTER_API_KEY.replace(/\s+/g, '') : null;
if(!key) { console.log('Error: no key found in process.env'); process.exit(1); }

console.log('Testing key JSON:', JSON.stringify(key));
fetch("https://openrouter.ai/api/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": `Bearer ${key}`,
    "Content-Type": "application/json",
    "HTTP-Referer": "http://localhost:5000",
    "X-Title": "Pulse AI News Dashboard"
  },
  body: JSON.stringify({
    model: "meta-llama/llama-3.3-70b-instruct:free",
    messages: [{ role: "user", content: `Summarize this text in 2 short bullet points: "Hello world"` }]
  })
}).then(r => r.json()).then(d => console.log('Response:', JSON.stringify(d).substring(0, 500))).catch(e => console.error(e));
