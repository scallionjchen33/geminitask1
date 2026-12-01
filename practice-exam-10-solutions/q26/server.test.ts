import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

const convert = (body: object) => {
  const res = request('POST', SERVER_URL + '/temperature/convert', { json: body });
  return { status: res.statusCode, body: res.getJSON() };
};

describe('POST /temperature/convert', () => {
  test.each([
    ['C to C', 25, 'C', 'C', 25],
    ['C to F', 100, 'C', 'F', 212],
    ['C to K', 0, 'C', 'K', 273.15],
    ['F to C', 212, 'F', 'C', 100],
    ['K to C', 300, 'K', 'C', 26.85],
  ])('%s', (_name, value, from, to, result) => {
    expect(convert({ value, from, to })).toStrictEqual({ status: 200, body: { result } });
  });

  test.each([
    ['bad value', { value: 'hot', from: 'C', to: 'F' }, 'Value must be a number'],
    ['bad from', { value: 5, from: 'X', to: 'F' }, "Unknown unit 'X'"],
    ['absolute zero', { value: -300, from: 'C', to: 'F' }, 'Below absolute zero'],
    ['bad to', { value: 5, from: 'C', to: 'Z' }, "Unknown unit 'Z'"],
  ])('%s -> 400', (_name, body, error) => {
    expect(convert(body)).toStrictEqual({ status: 400, body: { error } });
  });
});
