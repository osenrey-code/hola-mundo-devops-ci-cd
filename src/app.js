const express = require('express');

function createApp() {
  const app = express();

  app.get('/', (_request, response) => {
    response.status(200).type('html').send(`
      <!doctype html>
      <html lang="es">
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1">
          <title>Hola Mundo DevOps</title>
          <style>
            :root { color-scheme: dark; font-family: system-ui, sans-serif; }
            body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #101827; }
            main { max-width: 680px; padding: 3rem; text-align: center; border: 1px solid #334155; border-radius: 1rem; background: #172033; box-shadow: 0 20px 60px #0006; }
            h1 { margin-top: 0; color: #67e8f9; }
            p { color: #cbd5e1; line-height: 1.6; }
            code { color: #f0abfc; }
          </style>
        </head>
        <body>
          <main>
            <h1>¡Hola Mundo!</h1>
            <p>Aplicación desplegada con un flujo DevOps de CI/CD.</p>
            <p><code>GitHub Actions → Docker Hub → Render</code></p>
          </main>
        </body>
      </html>
    `);
  });

  app.get('/health', (_request, response) => {
    response.status(200).json({ status: 'ok' });
  });

  return app;
}

module.exports = { createApp };
