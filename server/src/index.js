import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  site,
  stats,
  hero,
  about,
  impactStories,
  highlights,
  getInvolved,
  footer,
} from "./data/content.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/site", (_req, res) => {
  res.json({ site, footer });
});

app.get("/api/home", (_req, res) => {
  res.json({ hero, stats });
});

app.get("/api/about", (_req, res) => {
  res.json(about);
});

app.get("/api/impact-stories", (_req, res) => {
  res.json(impactStories);
});

app.get("/api/impact-stories/:slug", (req, res) => {
  const story = impactStories.find((s) => s.slug === req.params.slug);
  if (!story) return res.status(404).json({ error: "Story not found" });
  res.json(story);
});

app.get("/api/highlights", (_req, res) => {
  res.json(highlights);
});

app.get("/api/highlights/:slug", (req, res) => {
  const item = highlights.find((h) => h.slug === req.params.slug);
  if (!item) return res.status(404).json({ error: "Highlight not found" });
  res.json(item);
});

app.get("/api/get-involved", (_req, res) => {
  res.json(getInvolved);
});

app.post("/api/partner", (req, res) => {
  const { name, email, organization, message } = req.body ?? {};
  if (!name || !email) {
    return res.status(400).json({ error: "Name and email are required" });
  }
  console.log("[Partner inquiry]", { name, email, organization, message });
  res.json({ success: true, message: "Thank you. We will be in touch soon." });
});

const clientDist = path.join(__dirname, "../../client/dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (_req, res) => {
    res.sendFile(path.join(clientDist, "index.html"), (err) => {
      if (err) res.status(404).json({ error: "Not found" });
    });
  });
}

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
