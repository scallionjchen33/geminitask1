import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

const post = (path: string, body: object) => {
  const res = request('POST', SERVER_URL + path, { json: body });
  return { status: res.statusCode, body: res.getJSON() };
};

describe('POST /rle/encode', () => {
  test('success', () => {
    expect(post('/rle/encode', { text: 'aaabcc' })).toStrictEqual({ status: 200, body: { encoded: 'a3b1c2' } });
  });
  test('not a string', () => {
    expect(post('/rle/encode', { text: 5 })).toStrictEqual({ status: 400, body: { error: 'Text must be a string' } });
  });
  test('error', () => {
    expect(post('/rle/encode', { text: 'ABC' })).toStrictEqual({ status: 400, body: { error: 'Only lowercase letters are allowed' } });
  });
});

describe('POST /rle/decode', () => {
  test('success', () => {
    expect(post('/rle/decode', { encoded: 'a3b1c2' })).toStrictEqual({ status: 200, body: { text: 'aaabcc' } });
  });
  test('not a string', () => {
    expect(post('/rle/decode', { encoded: 5 })).toStrictEqual({ status: 400, body: { error: 'Encoded text must be a string' } });
  });
  test('invalid encoding', () => {
    expect(post('/rle/decode', { encoded: 'abc' })).toStrictEqual({ status: 400, body: { error: 'Invalid encoding' } });
  });
  test('zero count', () => {
    expect(post('/rle/decode', { encoded: 'a0' })).toStrictEqual({ status: 400, body: { error: 'Count cannot be zero' } });
  });
});
