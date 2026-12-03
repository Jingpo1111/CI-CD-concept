import { test } from 'node:test';
import assert from 'node:assert/strict';
import { add, createApp } from '../src/app.js';

test('add() sums two numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('GET /health returns ok', async (t) => {
  const server = createApp().listen(0); // 0 = any free port
  t.after(() => server.close());

  const res = await fetch(`http://localhost:${server.address().port}/health`);

  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: 'ok' });
});
