import { describe, test, expect } from 'vitest';

// Q26 Part B: with the server running (npm run server26), add HTTP tests until
// 100% of the statements in server.ts are covered (see the question for how to measure it).

const URL = 'http://localhost:49177';

async function post(body: object) {
  const res = await fetch(URL + '/parking/fee', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
}

describe('POST /parking/fee', () => {
  test('success', async () => {
    expect(await post({ minutes: 120, vehicle: 'car', hasPermit: false })).toStrictEqual({
      status: 200, body: { fee: 8 },
    });
  });

  // TODO: complete me!
});
