import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

const base = {
  weightKg: 2, lengthCm: 30, widthCm: 20, heightCm: 10,
  destination: 'domestic', express: false, fragile: false,
};

const quote = (parcel: object) => {
  const res = request('POST', SERVER_URL + '/parcel/quote', { json: { parcel } });
  return res.getJSON();
};

describe('POST /parcel/quote', () => {
  test.each([
    ['zero weight', { weightKg: 0 }, { status: 'rejected', reason: 'Invalid weight or dimensions' }],
    ['zero volume', { heightCm: 0 }, { status: 'rejected', reason: 'Invalid weight or dimensions' }],
    ['too heavy', { weightKg: 31 }, { status: 'rejected', reason: 'Parcel too heavy' }],
    ['too large', { widthCm: 151 }, { status: 'rejected', reason: 'Parcel too large' }],
    ['express international', { destination: 'international', express: true },
      { status: 'rejected', reason: 'Express not available internationally' }],
    ['domestic base', {}, { status: 'ok', price: 8 }],
    ['international base', { destination: 'international' }, { status: 'ok', price: 25 }],
    ['weight > 10', { weightKg: 12 }, { status: 'ok', price: 18 }],
    ['weight > 5', { weightKg: 7 }, { status: 'ok', price: 13 }],
    ['bulky', { lengthCm: 100, widthCm: 100, heightCm: 11 }, { status: 'ok', price: 15 }],
    ['fragile', { fragile: true }, { status: 'ok', price: 14 }],
    ['express domestic', { express: true }, { status: 'ok', price: 12 }],
  ])('%s', (_name, override, expected) => {
    expect(quote({ ...base, ...override })).toStrictEqual(expected);
  });
});
