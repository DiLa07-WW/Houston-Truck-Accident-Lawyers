const express = require('express');
const path = require('path');
const app = express();
const port = 80; // CapRover expects the app to listen on port 80

// Custom middleware to set the correct Content-Type for .tsx files
// This allows the browser to interpret them as JavaScript modules
app.use((req, res, next) => {
  if (req.path.endsWith('.tsx')) {
    res.type('application/javascript; charset=utf-8');
  }
  next();
});

// Serve all static files from the root directory of the project
app.use(express.static(__dirname));

// A catch-all route to ensure that any direct navigation attempts
// are handled by serving the main index.html file.
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running and listening on port ${port}`);
});
