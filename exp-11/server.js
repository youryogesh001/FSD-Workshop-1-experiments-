const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB error:', err));

app.get('/', (req, res) => {
  res.send('Node.js + MongoDB running inside Docker!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});