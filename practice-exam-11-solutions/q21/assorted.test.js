import { describe, test, expect } from 'vitest';
import { reverseWords, invertGroups, findDuplicates, mergeSorted } from './assorted';

describe('reverseWords', () => {
  test.each([
    ['the quick brown fox', 'fox brown quick the'],
    ['  hello   world ', 'world hello'],
    ['single', 'single'],
    ['', ''],
    ['   ', ''],
  ])('reverseWords("%s") => "%s"', (input, expected) => {
    expect(reverseWords(input)).toBe(expected);
  });
});

describe('invertGroups', () => {
  test('groups people, keeping order', () => {
    expect(invertGroups({ alice: 'A', bob: 'B', cara: 'A' })).toStrictEqual({ A: ['alice', 'cara'], B: ['bob'] });
  });
  test('single entry', () => {
    expect(invertGroups({ solo: 'X' })).toStrictEqual({ X: ['solo'] });
  });
  test('everyone in one group', () => {
    expect(invertGroups({ a: 'G', b: 'G', c: 'G' })).toStrictEqual({ G: ['a', 'b', 'c'] });
  });
  test('empty', () => {
    expect(invertGroups({})).toStrictEqual({});
  });
});

describe('findDuplicates', () => {
  test('each duplicate once, first-appearance order', () => {
    expect(findDuplicates([1, 2, 1, 3, 2, 1])).toStrictEqual([1, 2]);
    expect(findDuplicates(['b', 'a', 'a', 'b'])).toStrictEqual(['b', 'a']);
  });
  test('no duplicates', () => {
    expect(findDuplicates([1, 2, 3])).toStrictEqual([]);
  });
  test('falsy values count', () => {
    expect(findDuplicates([0, 0, '', ''])).toStrictEqual([0, '']);
  });
  test('empty', () => {
    expect(findDuplicates([])).toStrictEqual([]);
  });
});

describe('mergeSorted', () => {
  test.each([
    [[1, 4, 7], [2, 3, 9], [1, 2, 3, 4, 7, 9]],
    [[], [5], [5]],
    [[5], [], [5]],
    [[1, 1], [1], [1, 1, 1]],
    [[1, 2, 3], [4, 5], [1, 2, 3, 4, 5]],
    [[4, 5], [1, 2, 3], [1, 2, 3, 4, 5]],
    [[], [], []],
  ])('mergeSorted(%j, %j) => %j', (a, b, expected) => {
    expect(mergeSorted(a, b)).toStrictEqual(expected);
  });
  test('does not modify the inputs', () => {
    const a = [1, 3];
    const b = [2];
    mergeSorted(a, b);
    expect(a).toStrictEqual([1, 3]);
    expect(b).toStrictEqual([2]);
  });
});
