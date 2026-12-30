
import express from "express";

const app = express();

const PORT = 5000;

// Middleware to read JSON data
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("AI Chat Assistant Server is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
