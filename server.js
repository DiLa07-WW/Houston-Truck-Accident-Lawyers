const express = require('express');
const path = require('path');
const app = express();

// This is the correct port for CapRover
const port = process.env.PORT || 8080;

// --- THIS IS THE MOST IMPORTANT CHANGE ---
// Serve the "dist" folder (which contains the built React app)
app.use(express.static(path.join(__dirname, 'dist')));

// A catch-all route to serve the index.html from the "dist" folder
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running and listening on port ${port}`);
});
