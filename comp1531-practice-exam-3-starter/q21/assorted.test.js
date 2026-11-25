import { describe, test, expect } from 'vitest';
import { countVowelsAndConsonants, formatCurrency, findLongestUniqueSubarray } from './assorted';

describe('countVowelsAndConsonants', () => {
  test.each([
    { input: 'Hello World!', expected: { vowels: 3, consonants: 7 } },
    { input: 'COMP1531', expected: { vowels: 1, consonants: 3 } },
    { input: '12345!@#$', expected: { vowels: 0, consonants: 0 } },
    { input: '', expected: { vowels: 0, consonants: 0 } },
  ])('countVowelsAndConsonants($input) => $expected', ({ input, expected }) => {
    expect(countVowelsAndConsonants(input)).toStrictEqual(expected);
  });
});

describe('formatCurrency', () => {
  test.each([
    { input: 1250, expected: '$12.50' },
    { input: 5, expected: '$0.05' },
    { input: 0, expected: '$0.00' },
    { input: 100, expected: '$1.00' },
  ])('formatCurrency($input) => $expected', ({ input, expected }) => {
    expect(formatCurrency(input)).toBe(expected);
  });
});

describe('findLongestUniqueSubarray', () => {
  test.each([
    { input: [1, 2, 3, 1, 2, 3, 4, 5], expected: 5 },
    { input: [1, 1, 1, 1], expected: 1 },
    { input: [], expected: 0 },
    { input: [5, 4, 3, 2, 1], expected: 5 },
  ])('findLongestUniqueSubarray($input) => $expected', ({ input, expected }) => {
    expect(findLongestUniqueSubarray(input)).toBe(expected);
  });
});
