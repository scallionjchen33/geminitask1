import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

const format = (body: object) => {
  const res = request('POST', SERVER_URL + '/duration/format', { json: body });
  return { status: res.statusCode, body: res.getJSON() };
};

describe('POST /duration/format', () => {
  test('success (short)', () => {
    expect(format({ seconds: 3725 })).toStrictEqual({ status: 200, body: { text: '1h 2m 5s' } });
  });
  test('success (long)', () => {
    expect(format({ seconds: 61, long: true })).toStrictEqual({ status: 200, body: { text: '1 minute 1 second' } });
  });
  test('zero', () => {
    expect(format({ seconds: 0 })).toStrictEqual({ status: 200, body: { text: '0s' } });
  });
  test('error', () => {
    expect(format({ seconds: -5 })).toStrictEqual({ status: 400, body: { error: 'Invalid number of seconds' } });
  });
});
