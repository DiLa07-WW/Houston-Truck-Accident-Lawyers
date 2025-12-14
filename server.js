const express = require('express');
const { createServer } = require('vite');

const port = 80;

(async () => {
  const app = express();

  // Create Vite server in middleware mode and configure the app type as 'spa'
  // This enables the server to compile .tsx files on the fly
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  // Use vite's connect instance as middleware. 
  app.use(vite.middlewares);

  app.listen(port, () => {
    console.log(`Server running and listening on port ${port}`);
  });
})();