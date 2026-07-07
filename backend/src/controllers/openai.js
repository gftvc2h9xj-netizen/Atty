import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export async function generateFromPrompt(prompt, options = {}) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) throw new Error("Missing OPENAI_API_KEY");

  const messages = [
    { role: "system", content: "You are an assistant that writes clear, well-structured articles." },
    { role: "user", content: prompt }
  ];

  const body = {
    model: options.model || "gpt-4o-mini",
    messages,
    max_tokens: options.max_tokens || 800,
    temperature: options.temperature ?? 0.7
  };

  const response = await axios.post(process.env.OPENAI_API_URL || "https://api.openai.com/v1/chat/completions", body, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    }
  });

  // navigate standard Chat Completions response
  const choice = response.data.choices?.[0];
  const text = choice?.message?.content ?? (choice?.text ?? "");
  return text;
}
