import { describe, test, expect, beforeEach } from 'vitest';
import request from 'sync-request-curl';
import { port, url } from './config.json';

const SERVER_URL = `${url}:${port}`;

export function clear() {
  const res = request('DELETE', SERVER_URL + '/clear');
  return { status: res.statusCode, body: res.getJSON() };
}

beforeEach(() => { clear(); });

describe('HTTP API', () => {
  test('DELETE /clear', () => {
    const { status, body } = clear();
    expect(status).toBe(200);
    expect(body).toStrictEqual({});
  });
});
