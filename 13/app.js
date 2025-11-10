// app.js
const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve the HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Handle GET Request
app.get('/greet', (req, res) => {
  const name = req.query.name || 'Guest';
  res.send(`<h2>Hello, ${name}!</h2><p>This is a GET response from the server.</p>`);
});

// Handle POST Request
app.post('/submit', (req, res) => {
  const { username, email } = req.body;
  res.send(`
    <h2>POST Request Received!</h2>
    <p><strong>Username:</strong> ${username}</p>
    <p><strong>Email:</strong> ${email}</p>
  `);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
