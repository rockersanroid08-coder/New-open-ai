// index.js - Express backend for Praveen AI Chatbot
import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const PORT = process.env.PORT || 3000;
const OPENAI_KEY = process.env.OPENAI_API_KEY;

app.get("/", (req, res) => {
  res.send("✅ Praveen AI Backend running. Use POST /chat with JSON { message }");
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "No message provided" });
    }

    if (!OPENAI_KEY) {
      console.error("Missing OPENAI_API_KEY");
      return res.status(500).json({ error: "Server misconfiguration: missing API key" });
    }

    const payload = {
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: message }],
      max_tokens: 800,
    };

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify(payload)
    });

    const data = await r.json();

    // Safely extract reply text (avoid crashes)
    const reply = data?.choices?.[0]?.message?.content ?? data?.choices?.[0]?.text ?? null;

    if (!reply) {
      console.error("OpenAI returned no reply:", JSON.stringify(data));
      return res.status(502).json({ error: "No reply from OpenAI", raw: data });
    }

    res.json({ reply });
  } catch (err) {
    console.error("Server error:", err);
    res.status(500).json({ error: "Internal server error", details: err.message });
  }
});

app.listen(PORT, () => console.log(`🚀 Server listening on port ${PORT}`));
