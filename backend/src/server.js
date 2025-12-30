require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const { saveMessage, listMessages } = require("./db");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: ["http://localhost:3000", "http://127.0.0.1:3000"], methods: ["GET", "POST"] }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "mohsin-portfolio-api" });
});

app.get("/api/projects", (_req, res) => {
  const projects = [
    {
      title: "Sales Forecasting Suite",
      summary: "Feature engineering, model training, and monitoring for sales prediction.",
      stack: ["Python", "FastAPI", "ML", "Docker"]
    },
    {
      title: "Customer 360 Platform",
      summary: "Unified profiles, event ingestion, and query APIs.",
      stack: ["Node.js", "PostgreSQL", "Redis"]
    },
    {
      title: "Marketing Analytics Dashboard",
      summary: "Interactive dashboards for ROI, retention, and funnels.",
      stack: ["React", "D3.js", "SQL"]
    }
  ];
  res.json(projects);
});

app.post("/api/messages", async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing name, email, or message" });
  }
  try {
    const result = await saveMessage({ name, email, message });
    res.status(201).json({ ok: true, id: result.id });
  } catch (err) {
    res.status(500).json({ error: "Could not save message" });
  }
});

app.get("/api/messages", async (_req, res) => {
  try {
    const rows = await listMessages();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Could not load messages" });
  }
});

app.listen(PORT, () => {
  console.log(`Portfolio API running on http://localhost:${PORT}`);
});

