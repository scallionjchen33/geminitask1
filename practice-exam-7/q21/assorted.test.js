import { describe, test, expect } from 'vitest';
import { padNumber, swapKeysAndValues, applyN, longestStreak } from './assorted';

describe('padNumber', () => {
  test.each([
    { n: 7, width: 3, expected: '007' },
    { n: 123, width: 3, expected: '123' },
    { n: 12345, width: 3, expected: '12345' },
    { n: 0, width: 2, expected: '00' },
    { n: 42, width: 0, expected: '42' },
    { n: 5, width: 1, expected: '5' },
  ])('padNumber($n, $width) => "$expected"', ({ n, width, expected }) => {
    expect(padNumber(n, width)).toBe(expected);
  });
});

describe('swapKeysAndValues', () => {
  test('string values', () => {
    expect(swapKeysAndValues({ a: 'x', b: 'y' })).toStrictEqual({ x: 'a', y: 'b' });
  });
  test('number values become string keys', () => {
    expect(swapKeysAndValues({ one: 1, two: 2 })).toStrictEqual({ 1: 'one', 2: 'two' });
  });
  test('empty object', () => {
    expect(swapKeysAndValues({})).toStrictEqual({});
  });
  test('does not modify the original', () => {
    const original = { a: 'x' };
    swapKeysAndValues(original);
    expect(original).toStrictEqual({ a: 'x' });
  });
});

describe('applyN', () => {
  test('doubling three times', () => {
    expect(applyN(x => x * 2, 3, 1)).toBe(8);
  });
  test('works with strings', () => {
    expect(applyN(s => s + '!', 2, 'hi')).toBe('hi!!');
  });
  test('zero times returns the start value', () => {
    expect(applyN(x => x + 1, 0, 5)).toBe(5);
  });
  test('once', () => {
    expect(applyN(x => x - 3, 1, 10)).toBe(7);
  });
  test('works with array values', () => {
    expect(applyN(arr => [...arr, 0], 2, [1])).toStrictEqual([1, 0, 0]);
  });
});

describe('longestStreak', () => {
  test.each([
    { input: [1, 1, 2, 2, 2, 3], expected: 3 },
    { input: ['a', 'b', 'a', 'a'], expected: 2 },
    { input: [7], expected: 1 },
    { input: [1, 2, 3], expected: 1 },
    { input: [4, 4, 4, 4], expected: 4 },
    { input: [], expected: 0 },
    { input: [5, 5, 1, 1, 1, 1, 5, 5], expected: 4 },
  ])('longestStreak($input) => $expected', ({ input, expected }) => {
    expect(longestStreak(input)).toBe(expected);
  });
});
