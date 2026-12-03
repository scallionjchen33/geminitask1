import { describe, test, expect } from 'vitest';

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
  test('permit discount', async () => {
    expect(await post({ minutes: 120, vehicle: 'car', hasPermit: true })).toStrictEqual({
      status: 200, body: { fee: 4 },
    });
  });
  test('minutes not a number', async () => {
    expect((await post({ minutes: '120', vehicle: 'car', hasPermit: false })).status).toStrictEqual(400);
  });
  test('vehicle not a string', async () => {
    expect((await post({ minutes: 120, vehicle: 5, hasPermit: false })).status).toStrictEqual(400);
  });
  test('hasPermit not a boolean', async () => {
    expect((await post({ minutes: 120, vehicle: 'car', hasPermit: 'yes' })).status).toStrictEqual(400);
  });
  test('library error becomes 400', async () => {
    expect(await post({ minutes: 120, vehicle: 'bus', hasPermit: false })).toStrictEqual({
      status: 400, body: { error: 'Invalid vehicle' },
    });
  });
});
