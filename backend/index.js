
import "dotenv/config";
import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 5000;

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("AI Chat Assistant Server is running!");
});

// Chat API
app.post("/api/chat", async (req, res) => {
  try {
    const { message, previousId } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const interaction = await ai.interactions.create({
      model: "gemini-3.8-flash",
      input: message,
      previous_interaction_id: previousId || undefined
    });

    res.json({
      reply: interaction.output_text,
      id: interaction.id
    });

  } catch (error) {
    console.error("Gemini error:", error);
    console.error("Status:", error.status);
    console.error("Details:", error);

    res.status(500).json({
      error: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
