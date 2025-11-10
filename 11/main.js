// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// Create file
app.post('/create', (req, res) => {
  const { filename } = req.body;
  fs.writeFile(filename, '', err => {
    if (err) return res.status(500).send('Error creating file');
    res.send('File created successfully');
  });
});

// Write file
app.post('/write', (req, res) => {
  const { filename, content } = req.body;
  fs.writeFile(filename, content, err => {
    if (err) return res.status(500).send('Error writing file');
    res.send('File written successfully');
  });
});

// Read file
app.post('/read', (req, res) => {
  const { filename } = req.body;
  fs.readFile(filename, 'utf8', (err, data) => {
    if (err) return res.status(500).send('Error reading file');
    res.send(data);
  });
});

// Append file
app.post('/append', (req, res) => {
  const { filename, content } = req.body;
  fs.appendFile(filename, content, err => {
    if (err) return res.status(500).send('Error appending file');
    res.send('Content appended successfully');
  });
});

// Delete file
app.post('/delete', (req, res) => {
  const { filename } = req.body;
  fs.unlink(filename, err => {
    if (err) return res.status(500).send('Error deleting file');
    res.send('File deleted successfully');
  });
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
