import { describe, test, expect } from 'vitest';
import { isPalindrome, uniqueSorted, salesByRegion, longestStreak } from './assorted';

describe('isPalindrome', () => {
  test.each([
    ['Racecar', true],
    ['A man, a plan, a canal: Panama', true],
    ['hello', false],
    ['ab', false],
    ['a', true],
    ['', true],
    ['12321', true],
    ['12 3 1', false],
    ['!!', true],
  ])('isPalindrome("%s") => %s', (input, expected) => {
    expect(isPalindrome(input)).toBe(expected);
  });
});

describe('uniqueSorted', () => {
  test('removes duplicates and sorts', () => {
    expect(uniqueSorted([3, 1, 3, 2, 1])).toStrictEqual([1, 2, 3]);
  });
  test('sorts numerically, not alphabetically', () => {
    expect(uniqueSorted([10, 9, 100])).toStrictEqual([9, 10, 100]);
  });
  test('negative numbers', () => {
    expect(uniqueSorted([0, -5, 5, -5])).toStrictEqual([-5, 0, 5]);
  });
  test('empty', () => {
    expect(uniqueSorted([])).toStrictEqual([]);
  });
  test('does not modify the input', () => {
    const nums = [2, 1, 2];
    uniqueSorted(nums);
    expect(nums).toStrictEqual([2, 1, 2]);
  });
});

describe('salesByRegion', () => {
  test('adds up per region', () => {
    expect(salesByRegion([
      { region: 'north', amount: 100 },
      { region: 'south', amount: 50 },
      { region: 'north', amount: 25 },
    ])).toStrictEqual({ north: 125, south: 50 });
  });
  test('a region with only zero sales is still listed', () => {
    expect(salesByRegion([{ region: 'east', amount: 0 }])).toStrictEqual({ east: 0 });
  });
  test('empty', () => {
    expect(salesByRegion([])).toStrictEqual({});
  });
});

describe('longestStreak', () => {
  test.each([
    [[1, 1, 2, 2, 2, 1], 3],
    [['a', 'b', 'a'], 1],
    [[7], 1],
    [[], 0],
    [[5, 5, 5, 5], 4],
    [[1, 2, 2, 3, 3], 2],
    [[0, 0, 1], 2],
  ])('longestStreak(%j) => %d', (arr, expected) => {
    expect(longestStreak(arr)).toBe(expected);
  });
});
