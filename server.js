import "dotenv/config";
import express from "express";
import { profile, profileKnowledge } from "./src/data/profile.js";

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "16kb" }));
app.use((req, res, next) => {
  const origin = req.get("Origin");
  const allowedOrigin = process.env.FRONTEND_ORIGIN;

  if (origin && allowedOrigin && origin === allowedOrigin) {
    res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }

  if (req.method === "OPTIONS") {
    return res.sendStatus(origin && origin === allowedOrigin ? 204 : 403);
  }

  return next();
});

app.post("/api/chat", async (req, res) => {
  const { messages } = req.body ?? {};
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 12 ||
    messages.some(
      (message, index) =>
        !message ||
        message.role !== (index % 2 === 0 ? "user" : "assistant") ||
        typeof message.text !== "string" ||
        !message.text.trim() ||
        message.text.length > 2000,
    )
  ) {
    return res.status(400).json({ error: "Please send a valid question." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "AI chat is not configured yet. Add a Gemini API key to the server environment.",
    });
  }

  const contents = messages.map(({ role, text }) => ({
    role: role === "assistant" ? "model" : "user",
    parts: [{ text: text.trim() }],
  }));

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: `You are a friendly, concise portfolio assistant. Answer visitor questions using only the profile information below. Do not invent personal details, credentials, dates, or project outcomes. If the information is not provided, say so and invite them to email ${profile.email}.\n\n${profileKnowledge}`,
            }],
          },
          contents,
          generationConfig: { maxOutputTokens: 400, temperature: 0.5 },
        }),
      },
    );

    const data = await response.json();
    if (!response.ok) {
      console.error("Gemini request failed:", response.status, data.error?.message);
      return res.status(502).json({ error: "The AI assistant is temporarily unavailable. Please try again." });
    }

    const reply = data.candidates?.[0]?.content?.parts
      ?.map((part) => part.text ?? "")
      .join("")
      .trim();
    if (!reply) {
      console.error("Gemini response did not contain a text reply.");
      return res.status(502).json({ error: "The AI assistant couldn't form a reply. Please try again." });
    }

    return res.json({ reply });
  } catch (error) {
    console.error("Gemini request error:", error);
    return res.status(502).json({ error: "Could not reach the AI assistant. Please try again." });
  }
});

app.listen(port, () => {
  console.log(`Portfolio API listening on http://localhost:${port}`);
});
