const express = require('express');
const bodyParser = require('body-parser');

const app = express();
const port = 5000;

// Middleware to parse JSON and form data
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// GET route — show message
app.get('/', (req, res) => {
  res.send('Welcome to Express.js GET and POST demo!');
});

// GET route — example with query parameters
app.get('/user', (req, res) => {
  const name = req.query.name || 'Guest';
  res.send(`Hello, ${name}! (GET request received)`);
});

// POST route — example to receive form or JSON data
app.post('/user', (req, res) => {
  const name = req.body.name;
  const age = req.body.age;
  res.send(`POST request received! Name: ${name}, Age: ${age}`);
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
