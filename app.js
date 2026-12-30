const express = require("express");
const cors = require("cors");
const { logger } = require("./middleware/middleware");
const postRouter = require("./routes/postRouter");
const commentRouter = require("./routes/commentRouter");

// app.js only BUILDS the Express app and exports it; server.js starts it.
// This lets the tests import the app without a running server or database.
const app = express();

app.use(logger);
app.use(cors({ origin: process.env.CLIENT_URL || "*" })); // which frontend may call this API
app.use(express.json());

// Health check: used by the CI test and to check the deployment
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/posts", postRouter);
app.use("/posts/:postId/comments", commentRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Page not found" });
});

// Error-handling middleware (Express 5 sends errors from async routes here)
app.use((err, req, res, next) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({ error: err.message });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

module.exports = app;
