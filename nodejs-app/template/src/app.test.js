const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('./app');

test('health endpoint returns ok', async () => {
  const response = await request(app).get('/healthz');
  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: 'ok' });
});

test('info endpoint identifies the generated service', async () => {
  const response = await request(app).get('/api/v1/info');
  assert.equal(response.status, 200);
  assert.equal(response.body.service, '${{ values.app_name }}');
});

test('metrics endpoint exposes app_up', async () => {
  const response = await request(app).get('/metrics');
  assert.equal(response.status, 200);
  assert.match(response.text, /app_up 1/);
});
