import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

const check = (password: string, username: string) => {
  const res = request('POST', SERVER_URL + '/password/check', { json: { password, username } });
  return res.getJSON();
};

describe('POST /password/check', () => {
  test.each([
    ['too short', 'Ab1', '', { valid: false, strength: 'weak', issues: ['too short'] }],
    ['contains username', 'ALICE-pass1X', 'alice', { valid: false, strength: 'weak', issues: ['contains username'] }],
    ['no digit', 'Abcdefghij', 'zed', { valid: false, strength: 'weak', issues: ['needs a digit'] }],
    ['no uppercase', 'abcdefg1h', 'zed', { valid: false, strength: 'weak', issues: ['needs an uppercase letter'] }],
    ['strong', 'Abcdefghij12345!', 'zed', { valid: true, strength: 'strong', issues: [] }],
    ['long, no symbol', 'Abcdefghij1234', 'zed', { valid: true, strength: 'medium', issues: [] }],
    ['short with symbol', 'Abcdef1!', 'zed', { valid: true, strength: 'medium', issues: [] }],
    ['weak but valid', 'Abcdefg1', 'zed', { valid: true, strength: 'weak', issues: [] }],
  ])('%s', (_name, password, username, expected) => {
    expect(check(password, username)).toStrictEqual(expected);
  });
});
