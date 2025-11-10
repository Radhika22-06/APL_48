// app.js
const express = require('express');
const app = express();
const port = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Serve static files (CSS, JS, Images if needed)
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.render('index', { title: 'Home Page', message: 'Welcome to Express.js Template Demo!' });
});

app.get('/about', (req, res) => {
  res.render('about', { title: 'About Us', info: 'This page is rendered using EJS template engine.' });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
