import express from "express";
import auth from "../middleware/auth.js";
import Article from "../models/Article.js";
import { generateFromPrompt } from "../controllers/openai.js";

const router = express.Router();

// Create by AI generation
router.post("/generate", auth, async (req, res) => {
  try {
    const { prompt, title, tags } = req.body;
    if (!prompt) return res.status(400).json({ message: "Missing prompt" });

    const content = await generateFromPrompt(prompt, {});

    const article = new Article({
      user: req.user.id,
      title: title || (prompt.length > 50 ? prompt.slice(0, 50) : `Article on ${Date.now()}`),
      content,
      prompt,
      tags: tags || []
    });
    await article.save();
    res.json(article);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Generation failed", error: err.message });
  }
});

// List user's articles
router.get("/", auth, async (req, res) => {
  const q = req.query.q;
  const filter = { user: req.user.id };
  if (q) {
    // simple text search across title/content
    filter.$or = [
      { title: new RegExp(q, "i") },
      { content: new RegExp(q, "i") },
      { tags: new RegExp(q, "i") }
    ];
  }
  const items = await Article.find(filter).sort({ updatedAt: -1 });
  res.json(items);
});

// Get single
router.get("/:id", auth, async (req, res) => {
  const article = await Article.findOne({ _id: req.params.id, user: req.user.id });
  if (!article) return res.status(404).json({ message: "Not found" });
  res.json(article);
});

// Update
router.put("/:id", auth, async (req, res) => {
  const { title, content, tags } = req.body;
  const article = await Article.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    { title, content, tags, updatedAt: Date.now() },
    { new: true }
  );
  if (!article) return res.status(404).json({ message: "Not found" });
  res.json(article);
});

// Delete
router.delete("/:id", auth, async (req, res) => {
  await Article.deleteOne({ _id: req.params.id, user: req.user.id });
  res.json({ ok: true });
});

export default router;
