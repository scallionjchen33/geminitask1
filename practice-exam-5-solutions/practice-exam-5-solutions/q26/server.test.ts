import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

const standard = { tier: 'standard', hasWaiver: false };
const premium = { tier: 'premium', hasWaiver: false };

const calc = (itemType: string, daysLate: number, member: Record<string, string | boolean>) => {
  const res = request('POST', SERVER_URL + '/fine/calculate', { json: { itemType, daysLate, member } });
  return res.getJSON();
};

describe('POST /fine/calculate', () => {
  test.each([
    ['negative days', 'book', -1, standard, { error: 'Invalid number of days late' }],
    ['fractional days', 'book', 1.5, standard, { error: 'Invalid number of days late' }],
    ['on time', 'book', 0, standard, { fine: 0 }],
    ['waiver', 'laptop', 5, { tier: 'standard', hasWaiver: true }, { fine: 0 }],
    ['book', 'book', 4, standard, { fine: 2 }],
    ['dvd', 'dvd', 4, standard, { fine: 4 }],
    ['laptop', 'laptop', 2, standard, { fine: 10 }],
    ['premium', 'book', 10, premium, { fine: 2.5 }],
    ['book cap', 'book', 100, standard, { fine: 20 }],
    ['laptop cap', 'laptop', 30, standard, { fine: 100 }],
  ])('%s', (_name, itemType, daysLate, member, expected) => {
    expect(calc(itemType, daysLate, member)).toStrictEqual(expected);
  });
});
