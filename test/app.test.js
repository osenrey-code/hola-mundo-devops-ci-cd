const assert = require('node:assert/strict');
const test = require('node:test');
const { createApp } = require('../src/app');

async function request(app, path) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();

  try {
    return await fetch(`http://127.0.0.1:${port}${path}`);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test('GET / responde con Hola Mundo', async () => {
  const response = await request(createApp(), '/');
  const body = await response.text();

  assert.equal(response.status, 200);
  assert.match(body, /Hola Mundo/);
});

test('GET /health responde el estado de salud', async () => {
  const response = await request(createApp(), '/health');

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});
