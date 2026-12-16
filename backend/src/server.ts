import path from "node:path";
import express from "express";

const app = express();

app.use(express.json());

// Serve the built frontend. The path is relative to the backend folder,
// which is where npm runs the backend scripts.
app.use(express.static(path.resolve("../frontend/dist")));

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
