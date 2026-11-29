import { describe, test, expect, vi } from 'vitest';
import { partition, deepFlatten, memoize, rotate } from './assorted';

describe('partition', () => {
  test('splits by predicate, keeping order', () => {
    expect(partition([1, 2, 3, 4, 5], n => n % 2 === 0)).toStrictEqual([[2, 4], [1, 3, 5]]);
  });
  test('everything passes', () => {
    expect(partition([1, 2], () => true)).toStrictEqual([[1, 2], []]);
  });
  test('nothing passes', () => {
    expect(partition(['a', 'b'], () => false)).toStrictEqual([[], ['a', 'b']]);
  });
  test('empty array', () => {
    expect(partition([], n => n > 0)).toStrictEqual([[], []]);
  });
  test('does not mutate input', () => {
    const input = [3, 1, 2];
    partition(input, n => n > 1);
    expect(input).toStrictEqual([3, 1, 2]);
  });
});

describe('deepFlatten', () => {
  test.each([
    { input: [1, [2, [3, [4]]]], expected: [1, 2, 3, 4] },
    { input: [[], [[]], 5], expected: [5] },
    { input: [], expected: [] },
    { input: [1, 2, 3], expected: [1, 2, 3] },
    { input: [['a'], [['b', ['c']]]], expected: ['a', 'b', 'c'] },
  ])('deepFlatten($input) => $expected', ({ input, expected }) => {
    expect(deepFlatten(input)).toStrictEqual(expected);
  });
  test('does not mutate input', () => {
    const input = [1, [2, [3]]];
    deepFlatten(input);
    expect(input).toStrictEqual([1, [2, [3]]]);
  });
});

describe('memoize', () => {
  test('returns the same results as the original', () => {
    expect(memoize(n => n * n)(4)).toBe(16);
  });
  test('calls the original once per distinct argument', () => {
    const fn = vi.fn(n => n * 2);
    const memo = memoize(fn);
    memo(2); memo(2); memo(2);
    memo(3); memo(3);
    expect(fn).toHaveBeenCalledTimes(2);
  });
  test('caches undefined results too', () => {
    const fn = vi.fn(() => undefined);
    const memo = memoize(fn);
    memo('x'); memo('x');
    expect(fn).toHaveBeenCalledTimes(1);
  });
  test('separate memoized functions have separate caches', () => {
    const fn = vi.fn(n => n + 1);
    const a = memoize(fn);
    const b = memoize(fn);
    a(1); b(1);
    expect(fn).toHaveBeenCalledTimes(2);
  });
});

describe('rotate', () => {
  test.each([
    { arr: [1, 2, 3, 4, 5], k: 2, expected: [4, 5, 1, 2, 3] },
    { arr: [1, 2, 3, 4, 5], k: 0, expected: [1, 2, 3, 4, 5] },
    { arr: [1, 2, 3, 4, 5], k: -1, expected: [2, 3, 4, 5, 1] },
    { arr: [1, 2, 3], k: 7, expected: [3, 1, 2] },
    { arr: [1, 2, 3], k: 3, expected: [1, 2, 3] },
    { arr: [1, 2, 3], k: -4, expected: [2, 3, 1] },
    { arr: [], k: 3, expected: [] },
    { arr: ['a'], k: 5, expected: ['a'] },
  ])('rotate($arr, $k) => $expected', ({ arr, k, expected }) => {
    expect(rotate(arr, k)).toStrictEqual(expected);
  });
  test('does not mutate input', () => {
    const input = [1, 2, 3];
    rotate(input, 1);
    expect(input).toStrictEqual([1, 2, 3]);
  });
});
