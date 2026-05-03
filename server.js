require('dotenv').config();
const express = require('express');
const path = require('path');
const chatHandler = require('./api/chat');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve static site files from this directory
app.use(express.static(path.join(__dirname)));

// Route all /api/chat POST requests to the serverless handler
app.post('/api/chat', chatHandler);

// Catch-all: serve index.html for any unmatched route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n  CUBE84 dev server running at http://localhost:${PORT}\n`);
});
