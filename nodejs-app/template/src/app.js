const express = require('express');
const os = require('node:os');

const app = express();
app.use(express.json());

app.get('/healthz', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/api/v1/info', (_req, res) => {
  res.json({
    service: '${{ values.app_name }}',
    hostname: os.hostname(),
    message: 'Hello from your platform-generated Node.js service'
  });
});

app.get('/metrics', (_req, res) => {
  res.type('text/plain').send(
    '# HELP app_up Whether the application is running\n' +
    '# TYPE app_up gauge\n' +
    'app_up 1\n'
  );
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
