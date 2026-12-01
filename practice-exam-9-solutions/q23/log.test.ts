import { describe, test, expect } from 'vitest';
import { parseLogLine, summarise, slowest } from './log';

const l1 = '2026-03-01T10:15:30 INFO GET /users 200 35ms';
const l2 = '2026-03-01T10:15:31 ERROR POST /orders 500 1200ms';
const l3 = '2026-03-01T10:15:32 WARN GET /users/7 404 12ms';
const l4 = '2026-03-01T10:15:33 INFO DELETE /orders/3 204 1200ms';
const bad = 'this is not a log line';

describe('parseLogLine', () => {
  test('parses every field', () => {
    expect(parseLogLine(l1)).toStrictEqual({
      date: '2026-03-01', time: '10:15:30', level: 'INFO', method: 'GET', path: '/users', status: 200, ms: 35,
    });
  });
  test('status and ms are numbers', () => {
    const entry = parseLogLine(l2);
    expect(entry.status).toBe(500);
    expect(entry.ms).toBe(1200);
  });
  test.each([
    [bad],
    [''],
    ['2026-03-01T10:15:30 DEBUG GET /users 200 35ms'],
    ['2026-03-01T10:15:30 INFO PATCH /users 200 35ms'],
    ['2026-03-01T10:15:30 INFO GET users 200 35ms'],
    ['2026-03-01T10:15:30 INFO GET /users 20 35ms'],
    ['2026-03-01T10:15:30 INFO GET /users 200 35'],
    [l1 + ' extra'],
  ])('invalid line %j throws', line => {
    expect(() => parseLogLine(line)).toThrow(`Invalid log line: '${line}'`);
  });
});

describe('summarise', () => {
  test('no lines', () => {
    expect(summarise([])).toStrictEqual({ byLevel: { INFO: 0, WARN: 0, ERROR: 0 }, invalid: [], errorRate: 0 });
  });
  test('counts levels and collects invalid lines in order', () => {
    expect(summarise([l1, bad, l2, l3, '', l4])).toStrictEqual({
      byLevel: { INFO: 2, WARN: 1, ERROR: 1 },
      invalid: [bad, ''],
      errorRate: 0.25,
    });
  });
  test('error rate is rounded to 2 decimal places', () => {
    expect(summarise([l1, l3, l2]).errorRate).toBe(0.33);
    expect(summarise([l1, l2, l2]).errorRate).toBe(0.67);
  });
  test('only invalid lines gives an error rate of 0', () => {
    expect(summarise([bad]).errorRate).toBe(0);
  });
});

describe('slowest', () => {
  test('slowest first, ties keep their order', () => {
    expect(slowest([l1, l2, l3, l4], 3)).toStrictEqual([
      { path: '/orders', ms: 1200 },
      { path: '/orders/3', ms: 1200 },
      { path: '/users', ms: 35 },
    ]);
  });
  test('invalid lines are ignored', () => {
    expect(slowest([bad, l3, ''], 2)).toStrictEqual([{ path: '/users/7', ms: 12 }]);
  });
  test('n of 0 or no lines', () => {
    expect(slowest([l1], 0)).toStrictEqual([]);
    expect(slowest([], 5)).toStrictEqual([]);
  });
  test('does not modify the input', () => {
    const lines = [l1, l2];
    slowest(lines, 1);
    expect(lines).toStrictEqual([l1, l2]);
  });
});
