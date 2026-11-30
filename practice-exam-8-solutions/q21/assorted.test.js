import { describe, test, expect } from 'vitest';
import { wordsStartingWith, zipObject, runningMax, topN } from './assorted';

describe('wordsStartingWith', () => {
  test.each([
    { str: 'Big brown bear', letter: 'b', expected: ['Big', 'brown', 'bear'] },
    { str: 'apple  Avocado kiwi', letter: 'A', expected: ['apple', 'Avocado'] },
    { str: 'hello', letter: 'z', expected: [] },
    { str: '', letter: 'a', expected: [] },
    { str: '   ', letter: 'a', expected: [] },
    { str: 'one two three', letter: 't', expected: ['two', 'three'] },
  ])('wordsStartingWith("$str", "$letter") => $expected', ({ str, letter, expected }) => {
    expect(wordsStartingWith(str, letter)).toStrictEqual(expected);
  });
});

describe('zipObject', () => {
  test('equal lengths', () => {
    expect(zipObject(['a', 'b'], [1, 2])).toStrictEqual({ a: 1, b: 2 });
  });
  test('more keys than values', () => {
    expect(zipObject(['a', 'b', 'c'], [1])).toStrictEqual({ a: 1 });
  });
  test('more values than keys', () => {
    expect(zipObject(['a'], [1, 2, 3])).toStrictEqual({ a: 1 });
  });
  test('falsy values are kept', () => {
    expect(zipObject(['a', 'b'], [0, false])).toStrictEqual({ a: 0, b: false });
  });
  test('empty arrays', () => {
    expect(zipObject([], [])).toStrictEqual({});
  });
});

describe('runningMax', () => {
  test.each([
    { input: [3, 1, 4, 1, 5], expected: [3, 3, 4, 4, 5] },
    { input: [-2, -5, -1], expected: [-2, -2, -1] },
    { input: [7], expected: [7] },
    { input: [1, 2, 3], expected: [1, 2, 3] },
    { input: [3, 2, 1], expected: [3, 3, 3] },
    { input: [], expected: [] },
  ])('runningMax($input) => $expected', ({ input, expected }) => {
    expect(runningMax(input)).toStrictEqual(expected);
  });
});

describe('topN', () => {
  test.each([
    { nums: [5, 1, 9, 3], n: 2, expected: [9, 5] },
    { nums: [5, 1, 9, 3], n: 10, expected: [9, 5, 3, 1] },
    { nums: [4, 4, 2], n: 2, expected: [4, 4] },
    { nums: [1, 2], n: 0, expected: [] },
    { nums: [], n: 3, expected: [] },
    { nums: [10, 9, 100], n: 2, expected: [100, 10] },
  ])('topN($nums, $n) => $expected', ({ nums, n, expected }) => {
    expect(topN(nums, n)).toStrictEqual(expected);
  });
  test('does not modify the input', () => {
    const input = [1, 3, 2];
    topN(input, 2);
    expect(input).toStrictEqual([1, 3, 2]);
  });
});
