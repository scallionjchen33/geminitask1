import { describe, test, expect } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

const check = (body: object) => {
  const res = request('POST', SERVER_URL + '/isbn/check', { json: body });
  return { status: res.statusCode, body: res.getJSON() };
};

describe('POST /isbn/check', () => {
  test.each([
    ['ISBN-10', '0306406152', true],
    ['ISBN-10 with X', '080442957X', true],
    ['ISBN-13', '9780306406157', true],
    ['bad ISBN-10 checksum', '0306406153', false],
    ['bad ISBN-10 characters', 'ABCDEFGHIJ', false],
    ['bad ISBN-13 checksum', '9780306406158', false],
    ['bad ISBN-13 characters', '978030640615X', false],
    ['wrong length', '123', false],
  ])('%s', (_name, isbn, valid) => {
    expect(check({ isbn })).toStrictEqual({ status: 200, body: { valid } });
  });

  test('not a string', () => {
    expect(check({ isbn: 42 })).toStrictEqual({ status: 400, body: { error: 'ISBN must be a string' } });
  });
});
