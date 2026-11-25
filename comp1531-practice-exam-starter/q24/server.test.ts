import { describe, test, expect, beforeEach } from 'vitest';
import request from 'sync-request-curl';
import { port, url } from './config.json';

const SERVER_URL = `${url}:${port}`;

describe('GET /clear', () => {
  test('clears database', () => {
    const res = request('DELETE', `${SERVER_URL}/clear`);
    expect(res.statusCode).toBe(200);
  });
});
