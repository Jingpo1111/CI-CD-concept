import { createServer } from 'node:http';

export function add(a, b) {
  return a + b;
}

export function createApp() {
  return createServer((req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(body));
    };

    if (req.url === '/health') return send(200, { status: 'ok' });
    if (req.url === '/') {
      return send(200, { message: 'Hello CI/CD', version: process.env.APP_VERSION ?? 'dev' });
    }
    return send(404, { error: 'Not found' });
  });
}
