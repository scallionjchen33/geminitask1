import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

const classify = (body: object) => {
  const res = request('POST', SERVER_URL + '/triangle/classify', { json: body });
  return { status: res.statusCode, body: res.getJSON() };
};

describe('POST /triangle/classify', () => {
  test.each([
    ['equilateral', 2, 2, 2],
    ['isosceles', 2, 2, 3],
    ['right scalene', 3, 4, 5],
    ['scalene', 4, 5, 6],
  ])('%s', (type, a, b, c) => {
    expect(classify({ a, b, c })).toStrictEqual({ status: 200, body: { type } });
  });

  test('invalid side -> 400', () => {
    expect(classify({ a: 0, b: 1, c: 1 })).toStrictEqual({ status: 400, body: { error: 'Sides must be positive numbers' } });
  });
  test('not a triangle -> 400', () => {
    expect(classify({ a: 1, b: 2, c: 3 })).toStrictEqual({ status: 400, body: { error: 'Not a triangle' } });
  });
});
