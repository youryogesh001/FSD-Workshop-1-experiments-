const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

function serveHtml(res, fileName) {
  const filePath = path.join(__dirname, fileName);
  fs.readFile(filePath, 'utf-8', (err, data) => {
    if (err) {
      res.status(500).send('Error loading page');
      return;
    }
    res.status(200).type('html').send(data);
  });
}

app.get('/', (req, res) => serveHtml(res, 'index.html'));
app.get('/about', (req, res) => serveHtml(res, 'about.html'));
app.get('/contact', (req, res) => serveHtml(res, 'contact.html'));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});