const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const User = require('./models/user');

const app = express();
app.use(bodyParser.json());

// ✅ Connect to MongoDB (use your MongoDB URI)
mongoose.connect('mongodb://127.0.0.1:27017/mongo_demo', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected'))
.catch(err => console.log('❌ MongoDB connection error:', err));

// 📌 Route to add user
app.post('/add', async (req, res) => {
  const { name, email } = req.body;
  const user = new User({ name, email });
  await user.save();
  res.send('User added successfully!');
});

// 📌 Route to view all users
app.get('/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Start server
app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
