import { describe, test, expect } from 'vitest';
import { acronym, countByLength, minMax, totalByCategory } from './assorted';

describe('acronym', () => {
  test.each([
    { input: 'portable network graphics', expected: 'PNG' },
    { input: '  as soon   as possible ', expected: 'ASAP' },
    { input: 'hello', expected: 'H' },
    { input: 'Already Upper Case', expected: 'AUC' },
    { input: '', expected: '' },
    { input: '   ', expected: '' },
  ])('acronym("$input") => "$expected"', ({ input, expected }) => {
    expect(acronym(input)).toBe(expected);
  });
});

describe('countByLength', () => {
  test('mixed lengths', () => {
    expect(countByLength(['a', 'bb', 'cc', 'd', 'eee'])).toStrictEqual({ 1: 2, 2: 2, 3: 1 });
  });
  test('all the same length', () => {
    expect(countByLength(['hello', 'world'])).toStrictEqual({ 5: 2 });
  });
  test('single word', () => {
    expect(countByLength(['hi'])).toStrictEqual({ 2: 1 });
  });
  test('empty array', () => {
    expect(countByLength([])).toStrictEqual({});
  });
});

describe('minMax', () => {
  test.each([
    { input: [3, 1, 2], expected: { min: 1, max: 3 } },
    { input: [5], expected: { min: 5, max: 5 } },
    { input: [-2, -9, -4], expected: { min: -9, max: -2 } },
    { input: [0, 0], expected: { min: 0, max: 0 } },
    { input: [7, 7, 1, 7], expected: { min: 1, max: 7 } },
  ])('minMax($input) => $expected', ({ input, expected }) => {
    expect(minMax(input)).toStrictEqual(expected);
  });
  test('empty array', () => {
    expect(minMax([])).toBeUndefined();
  });
});

describe('totalByCategory', () => {
  test('groups and adds', () => {
    expect(totalByCategory([
      { category: 'food', price: 5 },
      { category: 'toys', price: 12 },
      { category: 'food', price: 3 },
    ])).toStrictEqual({ food: 8, toys: 12 });
  });
  test('single item', () => {
    expect(totalByCategory([{ category: 'books', price: 20 }])).toStrictEqual({ books: 20 });
  });
  test('zero price still creates the category', () => {
    expect(totalByCategory([{ category: 'free', price: 0 }])).toStrictEqual({ free: 0 });
  });
  test('empty array', () => {
    expect(totalByCategory([])).toStrictEqual({});
  });
});
