const express = require('express');
const path = require('path');

const port = process.env.PORT || 80;
const isProduction = process.env.NODE_ENV === 'production';

(async () => {
  const app = express();

  if (isProduction) {
    // PRODUCTION: Serve static files from 'dist' folder
    console.log('Running in production mode');
    app.use(express.static(path.join(__dirname, 'dist')));

    // Handle SPA routing: send all non-static requests to index.html
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  } else {
    // DEVELOPMENT: Use Vite middleware
    console.log('Running in development mode');
    const { createServer } = require('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, () => {
    console.log(`Server running and listening on port ${port}`);
  });
})();
