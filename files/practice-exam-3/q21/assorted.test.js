import { describe, test, expect } from 'vitest';
import { zip, groupBy, pick, compose } from './assorted';

describe('zip', () => {
  test.each([
    { a: [1, 2, 3], b: ['a', 'b', 'c'], expected: [[1, 'a'], [2, 'b'], [3, 'c']] },
    { a: [1, 2, 3], b: ['a'], expected: [[1, 'a']] },
    { a: ['x'], b: [1, 2, 3], expected: [['x', 1]] },
    { a: [], b: [1, 2], expected: [] },
    { a: [], b: [], expected: [] },
  ])('zip($a, $b) => $expected', ({ a, b, expected }) => {
    expect(zip(a, b)).toStrictEqual(expected);
  });
});

describe('groupBy', () => {
  test('groups numbers by floor', () => {
    expect(groupBy([1.2, 1.5, 2.1], Math.floor)).toStrictEqual({ 1: [1.2, 1.5], 2: [2.1] });
  });
  test('groups strings by first letter', () => {
    expect(groupBy(['apple', 'avocado', 'banana'], s => s[0]))
      .toStrictEqual({ a: ['apple', 'avocado'], b: ['banana'] });
  });
  test('keeps original order within a group', () => {
    expect(groupBy([3, 1, 2, 4, 6], n => (n % 2 === 0 ? 'even' : 'odd')))
      .toStrictEqual({ odd: [3, 1], even: [2, 4, 6] });
  });
  test('empty array', () => {
    expect(groupBy([], x => x)).toStrictEqual({});
  });
  test('does not mutate input', () => {
    const input = ['a', 'bb', 'cc'];
    groupBy(input, s => s.length);
    expect(input).toStrictEqual(['a', 'bb', 'cc']);
  });
});

describe('pick', () => {
  test('picks listed keys', () => {
    expect(pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])).toStrictEqual({ a: 1, c: 3 });
  });
  test('ignores missing keys', () => {
    expect(pick({ a: 1 }, ['x'])).toStrictEqual({});
  });
  test('empty keys', () => {
    expect(pick({ a: 1 }, [])).toStrictEqual({});
  });
  test('does not mutate original', () => {
    const o = { a: 1, b: 2 };
    pick(o, ['a']);
    expect(o).toStrictEqual({ a: 1, b: 2 });
  });
});

describe('compose', () => {
  test('applies right to left', () => {
    expect(compose(x => x + 1, x => x * 2)(5)).toBe(11);
  });
  test('three functions', () => {
    expect(compose(s => s + '!', s => s.toUpperCase(), s => s.trim())('  hi ')).toBe('HI!');
  });
  test('single function', () => {
    expect(compose(x => x * 3)(4)).toBe(12);
  });
  test('no functions is identity', () => {
    expect(compose()(7)).toBe(7);
  });
});
