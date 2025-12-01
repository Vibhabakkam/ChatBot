import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.post("/api/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const response = await fetch("https://api-inference.huggingface.co/models/gpt2", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: message,
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("HuggingFace API error:", errorData);
      return res.status(500).json({ reply: "Error from HuggingFace API" });
    }

    const data = await response.json();
    const botReply = data[0]?.generated_text || "I couldn’t generate a reply.";
    res.json({ reply: botReply });

  } catch (error) {
    console.error("HuggingFace error:", error.message);
    res.status(500).json({ reply: "Error connecting to HuggingFace" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
