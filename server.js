const express = require('express');
const path = require('path');
const app = express();

// CapRover will tell the app which port to use.
// This is the correct way to set the port.
const port = process.env.PORT || 8080;

// Serve all static files (like index.html) from the root directory
app.use(express.static(__dirname));

// A catch-all route to serve index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(port, () => {
  console.log(`Server running and listening on port ${port}`);
});
