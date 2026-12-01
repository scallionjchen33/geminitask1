import { describe, test, expect } from 'vitest';
import { capitalizeWords, groupByLength, mostCommon, chunk } from './assorted';

describe('capitalizeWords', () => {
  test.each([
    { input: 'hello wORLD', expected: 'Hello World' },
    { input: '  the   quick fox ', expected: 'The Quick Fox' },
    { input: 'a', expected: 'A' },
    { input: 'ALL CAPS', expected: 'All Caps' },
    { input: '', expected: '' },
    { input: '   ', expected: '' },
  ])('capitalizeWords("$input") => "$expected"', ({ input, expected }) => {
    expect(capitalizeWords(input)).toBe(expected);
  });
});

describe('groupByLength', () => {
  test('groups and keeps order', () => {
    expect(groupByLength(['cat', 'horse', 'dog', 'mouse'])).toStrictEqual({ 3: ['cat', 'dog'], 5: ['horse', 'mouse'] });
  });
  test('duplicates are kept', () => {
    expect(groupByLength(['hi', 'hi', 'yo'])).toStrictEqual({ 2: ['hi', 'hi', 'yo'] });
  });
  test('single word', () => {
    expect(groupByLength(['a'])).toStrictEqual({ 1: ['a'] });
  });
  test('empty string is length 0', () => {
    expect(groupByLength([''])).toStrictEqual({ 0: [''] });
  });
  test('empty array', () => {
    expect(groupByLength([])).toStrictEqual({});
  });
});

describe('mostCommon', () => {
  test('clear winner', () => {
    expect(mostCommon([1, 2, 2, 3, 3, 3])).toBe(3);
  });
  test('tie goes to the one that appears first', () => {
    expect(mostCommon(['b', 'a', 'a', 'b'])).toBe('b');
    expect(mostCommon([5, 9, 9, 5, 1])).toBe(5);
  });
  test('falsy values still count', () => {
    expect(mostCommon([0, 0, 1])).toBe(0);
    expect(mostCommon(['', '', 'x'])).toBe('');
  });
  test('single value', () => {
    expect(mostCommon([7])).toBe(7);
  });
  test('empty', () => {
    expect(mostCommon([])).toBeUndefined();
  });
});

describe('chunk', () => {
  test('last chunk is shorter', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toStrictEqual([[1, 2], [3, 4], [5]]);
  });
  test('exact fit', () => {
    expect(chunk([1, 2, 3, 4], 2)).toStrictEqual([[1, 2], [3, 4]]);
    expect(chunk([1, 2, 3], 3)).toStrictEqual([[1, 2, 3]]);
  });
  test('size bigger than the array', () => {
    expect(chunk([1, 2], 5)).toStrictEqual([[1, 2]]);
  });
  test('size 1', () => {
    expect(chunk(['a', 'b'], 1)).toStrictEqual([['a'], ['b']]);
  });
  test('empty', () => {
    expect(chunk([], 2)).toStrictEqual([]);
  });
  test('does not modify the input', () => {
    const arr = [1, 2, 3];
    chunk(arr, 2);
    expect(arr).toStrictEqual([1, 2, 3]);
  });
});
