import { describe, test, expect } from 'vitest';
import { titleCase, wordFrequency, topPlayer, rotate } from './assorted.js';

describe('titleCase()', () => {
  test.each([
    ['the quick BROWN fox', 'The Quick Brown Fox'],
    ['hello', 'Hello'],
    ['HELLO', 'Hello'],
    ['a b c', 'A B C'],
    ['', ''],
    ['one  two', 'One  Two'],
  ])('titleCase(%j) => %j', (input, expected) => {
    expect(titleCase(input)).toStrictEqual(expected);
  });
});

describe('wordFrequency()', () => {
  test.each([
    ['the cat The dog', { the: 2, cat: 1, dog: 1 }],
    ['  a  a ', { a: 2 }],
    ['', {}],
    ['Go go GO go', { go: 4 }],
    ['one two three', { one: 1, two: 1, three: 1 }],
  ])('wordFrequency(%j)', (input, expected) => {
    expect(wordFrequency(input)).toStrictEqual(expected);
  });
});

describe('topPlayer()', () => {
  test('highest score wins', () => {
    expect(topPlayer([{ name: 'Amy', score: 12 }, { name: 'Bob', score: 20 }])).toBe('Bob');
    expect(topPlayer([{ name: 'Amy', score: 30 }, { name: 'Bob', score: 20 }, { name: 'Cat', score: 25 }])).toBe('Amy');
  });
  test('first player wins a tie', () => {
    expect(topPlayer([{ name: 'Amy', score: 9 }, { name: 'Bob', score: 9 }])).toBe('Amy');
    expect(topPlayer([{ name: 'Amy', score: 1 }, { name: 'Bob', score: 9 }, { name: 'Cat', score: 9 }])).toBe('Bob');
  });
  test('negative and zero scores', () => {
    expect(topPlayer([{ name: 'Amy', score: -5 }, { name: 'Bob', score: -2 }])).toBe('Bob');
    expect(topPlayer([{ name: 'Amy', score: 0 }])).toBe('Amy');
  });
  test('no players', () => {
    expect(topPlayer([])).toBeUndefined();
  });
});

describe('rotate()', () => {
  test.each([
    [[1, 2, 3, 4, 5], 2, [4, 5, 1, 2, 3]],
    [[1, 2, 3], 4, [3, 1, 2]],
    [[1, 2, 3], 3, [1, 2, 3]],
    [[1, 2, 3], 0, [1, 2, 3]],
    [[7], 10, [7]],
    [[], 5, []],
  ])('rotate(%j, %d) => %j', (arr, k, expected) => {
    expect(rotate(arr, k)).toStrictEqual(expected);
  });
  test('does not modify the input', () => {
    const arr = [1, 2, 3];
    rotate(arr, 1);
    expect(arr).toStrictEqual([1, 2, 3]);
  });
});
