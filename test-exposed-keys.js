import express from "express";

const app = express();

// ❌ Hardcoded API Keys (CRITICAL)
const OPENAI_API_KEY = "sk-1234567890abcdefghijklmnopqrstuvwxyz";
const GITHUB_TOKEN = "ghp_1234567890abcdefghijklmnopqrstuvwxyz12";
const AWS_ACCESS_KEY = "AKIA1234567890ABCD";

// ❌ Fake secret but looks real (should still detect)
const STRIPE_SECRET = "sk_live_51H8abcXYZ1234567890abcdef";

// ❌ Hardcoded password
const DB_PASSWORD = "password123";

// ❌ JWT token example
const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.abc.def";

// ❌ Insecure endpoint
app.get("/login", (req, res) => {
  const username = req.query.user;
  const password = req.query.pass;

  if (username === "admin" && password === "admin123") {
    res.send("Logged in");
  } else {
    res.send("Invalid credentials");
  }
});

// ❌ No input validation
app.post("/data", (req, res) => {
  const userInput = req.body.input;
  eval(userInput); // VERY dangerous
  res.send("Processed");
});

// ❌ HTTP request (not HTTPS)
fetch("http://api.example.com/data")
  .then(res => res.json())
  .then(data => console.log(data));

app.listen(3000, () => {
  console.log("Server running");
});