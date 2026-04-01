import https from 'https';
import dotenv from 'dotenv';
dotenv.config();

const key = process.env.OPENROUTER_API_KEY ? process.env.OPENROUTER_API_KEY.replace(/\s+/g, '') : null;

const data = JSON.stringify({
  model: "meta-llama/llama-3.3-70b-instruct:free",
  messages: [{ role: "user", content: "hello" }]
});

const options = {
  hostname: 'openrouter.ai',
  port: 443,
  path: '/api/v1/chat/completions',
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${key}`,
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(data),
    'HTTP-Referer': 'http://localhost:5000',
    'X-Title': 'Dashboard'
  }
};

const req = https.request(options, res => {
  let chunks = '';
  res.on('data', d => chunks += d);
  res.on('end', () => console.log('HTTPS Resp:', chunks));
});

req.on('error', error => {
  console.error(error);
});

req.write(data);
req.end();
