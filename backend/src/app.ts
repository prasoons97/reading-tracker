import path from "node:path";
import express from "express";

// The app is separate from server.ts so tests can use it without opening a port.
export const app = express();

app.use(express.json());

// Used by tests and monitoring to check that the backend is running.
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Serve the built frontend. The path is relative to the backend folder,
// which is where npm runs the backend scripts.
app.use(express.static(path.resolve("../frontend/dist")));
