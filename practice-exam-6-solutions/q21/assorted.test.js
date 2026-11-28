import { describe, test, expect } from 'vitest';
import { removeVowels, wordLengths, countGrades, cheapestByCategory } from './assorted';

describe('removeVowels', () => {
  test.each([
    { input: 'Hello World', expected: 'Hll Wrld' },
    { input: 'AEIOU', expected: '' },
    { input: 'xyz', expected: 'xyz' },
    { input: 'Education', expected: 'dctn' },
    { input: '', expected: '' },
  ])('removeVowels("$input") => "$expected"', ({ input, expected }) => {
    expect(removeVowels(input)).toBe(expected);
  });
});

describe('wordLengths', () => {
  test.each([
    { input: 'hello big world', expected: [5, 3, 5] },
    { input: '  a  bb ', expected: [1, 2] },
    { input: 'single', expected: [6] },
    { input: '', expected: [] },
    { input: '   ', expected: [] },
  ])('wordLengths("$input") => $expected', ({ input, expected }) => {
    expect(wordLengths(input)).toStrictEqual(expected);
  });
});

describe('countGrades', () => {
  test('one of each', () => {
    expect(countGrades([90, 80, 70, 60, 40])).toStrictEqual({ HD: 1, DN: 1, CR: 1, PS: 1, FL: 1 });
  });
  test('boundaries', () => {
    expect(countGrades([85, 100, 49])).toStrictEqual({ HD: 2, DN: 0, CR: 0, PS: 0, FL: 1 });
    expect(countGrades([75, 65, 50, 84, 74, 64])).toStrictEqual({ HD: 0, DN: 2, CR: 2, PS: 2, FL: 0 });
  });
  test('zero is a fail', () => {
    expect(countGrades([0])).toStrictEqual({ HD: 0, DN: 0, CR: 0, PS: 0, FL: 1 });
  });
  test('empty array still has all five keys', () => {
    expect(countGrades([])).toStrictEqual({ HD: 0, DN: 0, CR: 0, PS: 0, FL: 0 });
  });
});

describe('cheapestByCategory', () => {
  test('finds the cheapest per category', () => {
    expect(cheapestByCategory([
      { name: 'apple', category: 'fruit', price: 3 },
      { name: 'pear', category: 'fruit', price: 2 },
      { name: 'milk', category: 'dairy', price: 4 },
    ])).toStrictEqual({ fruit: 'pear', dairy: 'milk' });
  });
  test('tie keeps the first one', () => {
    expect(cheapestByCategory([
      { name: 'a', category: 'x', price: 5 },
      { name: 'b', category: 'x', price: 5 },
    ])).toStrictEqual({ x: 'a' });
  });
  test('a price of 0 can still be the cheapest', () => {
    expect(cheapestByCategory([
      { name: 'paid', category: 'x', price: 1 },
      { name: 'free', category: 'x', price: 0 },
    ])).toStrictEqual({ x: 'free' });
  });
  test('single item', () => {
    expect(cheapestByCategory([{ name: 'only', category: 'z', price: 9 }])).toStrictEqual({ z: 'only' });
  });
  test('empty array', () => {
    expect(cheapestByCategory([])).toStrictEqual({});
  });
});
