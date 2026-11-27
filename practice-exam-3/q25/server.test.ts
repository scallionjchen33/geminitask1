import { test, expect, beforeAll, afterAll } from 'vitest';
import type { Server } from 'http';
import { app } from './server';

// Part 2: write HTTP tests for POST /ticket/price.
// Run: npm run test-ticket-http

let server: Server;
let url = '';

beforeAll(async () => {
  await new Promise<void>((resolve) => {
    server = app.listen(0, () => {
      const address = server.address();
      const port = typeof address === 'object' && address !== null ? address.port : 0;
      url = `http://localhost:${port}`;
      resolve();
    });
  });
});

afterAll(() => {
  server.close();
});

// Sends a POST /ticket/price request and returns the status and body
async function getPrice(body: object) {
  const res = await fetch(`${url}/ticket/price`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
}

test('example - replace me', async () => {
  const res = await getPrice({ age: 30, isStudent: false, day: 'Monday', isMember: false });
  expect(res.status).toBe(200);
  expect(res.body).toStrictEqual({ price: 20 });
});
