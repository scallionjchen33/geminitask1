import { describe, test, expect } from 'vitest';
import { isAnagram, countByInitial, topScorer, rotate } from './assorted';

describe('isAnagram', () => {
  test.each([
    ['Listen', 'Silent', true],
    ['dormitory', 'dirty room', true],
    ['aab', 'abb', false],
    ['abc', 'abcd', false],
    ['', '  ', true],
    ['a', 'A', true],
  ])('isAnagram("%s", "%s") => %s', (a, b, expected) => {
    expect(isAnagram(a, b)).toBe(expected);
  });
});

describe('countByInitial', () => {
  test('groups case-insensitively', () => {
    expect(countByInitial(['alice', 'Adam', 'bob'])).toStrictEqual({ A: 2, B: 1 });
  });
  test('ignores empty names', () => {
    expect(countByInitial(['', 'zed'])).toStrictEqual({ Z: 1 });
  });
  test('empty array', () => {
    expect(countByInitial([])).toStrictEqual({});
  });
  test('many of one letter', () => {
    expect(countByInitial(['x', 'X', 'xy'])).toStrictEqual({ X: 3 });
  });
});

describe('topScorer', () => {
  test('highest total wins', () => {
    expect(topScorer([{ name: 'Amy', points: [3, 5] }, { name: 'Bo', points: [10] }])).toBe('Bo');
  });
  test('totals not single scores', () => {
    expect(topScorer([{ name: 'Amy', points: [4] }, { name: 'Bo', points: [1, 1, 1, 1, 1] }])).toBe('Bo');
  });
  test('tie goes to the first', () => {
    expect(topScorer([{ name: 'Amy', points: [4] }, { name: 'Bo', points: [1, 3] }])).toBe('Amy');
  });
  test('a lone player with no points', () => {
    expect(topScorer([{ name: 'Amy', points: [] }])).toBe('Amy');
  });
  test('negative totals', () => {
    expect(topScorer([{ name: 'Amy', points: [-5] }, { name: 'Bo', points: [-2] }])).toBe('Bo');
  });
  test('no players', () => {
    expect(topScorer([])).toBeUndefined();
  });
});

describe('rotate', () => {
  test.each([
    [[1, 2, 3, 4, 5], 2, [4, 5, 1, 2, 3]],
    [[1, 2, 3], 4, [3, 1, 2]],
    [[1, 2, 3], 3, [1, 2, 3]],
    [[1, 2, 3], 0, [1, 2, 3]],
    [[], 3, []],
    [['a'], 10, ['a']],
  ])('rotate(%j, %d) => %j', (arr, k, expected) => {
    expect(rotate(arr, k)).toStrictEqual(expected);
  });
  test('does not modify the input', () => {
    const arr = [1, 2, 3];
    rotate(arr, 1);
    expect(arr).toStrictEqual([1, 2, 3]);
  });
});
