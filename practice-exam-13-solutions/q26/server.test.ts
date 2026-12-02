import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

const quote = (body: object) => {
  const res = request('POST', SERVER_URL + '/shipping/quote', { json: body });
  return { status: res.statusCode, body: res.getJSON() };
};

describe('POST /shipping/quote', () => {
  test.each([
    ['local', { weightKg: 2, zone: 'local', express: false }, 5],
    ['national', { weightKg: 5, zone: 'national', express: false }, 10],
    ['international', { weightKg: 3, zone: 'international', express: false }, 25],
    ['heavy', { weightKg: 7.2, zone: 'national', express: false }, 16],
    ['express', { weightKg: 2, zone: 'local', express: true }, 7.5],
  ])('%s', (_name, body, cost) => {
    expect(quote(body)).toStrictEqual({ status: 200, body: { cost } });
  });

  test.each([
    ['invalid weight', { weightKg: 0, zone: 'local', express: false }, 'Invalid weight'],
    ['weight of the wrong type', { weightKg: '2', zone: 'local', express: false }, 'Invalid weight'],
    ['too heavy', { weightKg: 31, zone: 'local', express: false }, 'Too heavy'],
    ['invalid zone', { weightKg: 2, zone: 'moon', express: false }, 'Invalid zone'],
    ['no express international', { weightKg: 2, zone: 'international', express: true }, 'Express not available'],
  ])('%s -> 400', (_name, body, error) => {
    expect(quote(body)).toStrictEqual({ status: 400, body: { error } });
  });
});
