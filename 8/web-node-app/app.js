// app.js
const express = require("express");
const app = express();
const port = 3000;

// Serve static HTML files from "public" folder
app.use(express.static("public"));

// Basic route
app.get("/hello", (req, res) => {
  res.send("Hello, User! Welcome to my web-based Node.js app.");
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
