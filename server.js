const express = require("express");
const cors = require("cors");
const path = require("path");
const vocabulary = require("./data/vocabulary");
const app = express();
const port = process.env.PORT || 3333;

const directory = path.join(__dirname, "public");

app.use(cors());
app.use(express.static(directory));
const status = () => ({
  status: "ok",
  message: "🤖 API is online",
  timestamp: new Date().toISOString(),
});

app.get("/", (req, res) => {
  res.json({
    ...status(),
    routes: ["GET /", "GET /health", "GET /api/vocabulary"],
  });
});

app.get("/health", (req, res) => {
  res.json(status());
});

app.get("/api/vocabulary", (req, res) => {
  res.json(vocabulary);
});

app.listen(port, (err) => {
  if (err) {
    console.error("Failed to start:", err.message);
    process.exit(1);
  }
  console.log(`🤖 Server is running on port ${port}`);
});
