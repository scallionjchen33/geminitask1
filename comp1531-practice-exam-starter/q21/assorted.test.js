import { describe, test, expect } from 'vitest';
import { isPalindrome, truncateWords, findDuplicates } from './assorted';

describe('isPalindrome', () => {
  test.each([
    { input: 'A man, a plan, a canal: Panama', expected: true },
    { input: 'race a car', expected: false },
    { input: 'Was it a car or a cat I saw?', expected: true },
    { input: 'hello', expected: false },
    { input: '', expected: true },
  ])('isPalindrome("$input") => $expected', ({ input, expected }) => {
    expect(isPalindrome(input)).toBe(expected);
  });
});

describe('truncateWords', () => {
  test.each([
    { str: 'The quick brown fox jumps', maxWords: 3, expected: 'The quick brown...' },
    { str: 'Hello world', maxWords: 5, expected: 'Hello world' },
    { str: 'COMP1531 Practice Exam', maxWords: 2, expected: 'COMP1531 Practice...' },
    { str: '', maxWords: 3, expected: '' },
  ])('truncateWords("$str", $maxWords) => "$expected"', ({ str, maxWords, expected }) => {
    expect(truncateWords(str, maxWords)).toBe(expected);
  });
});

describe('findDuplicates', () => {
  test.each([
    { input: [1, 2, 3, 2, 4, 1, 5], expected: [1, 2] },
    { input: [1, 2, 3], expected: [] },
    { input: [5, 5, 5, 5], expected: [5] },
    { input: [], expected: [] },
  ])('findDuplicates($input) => $expected', ({ input, expected }) => {
    expect(findDuplicates(input)).toStrictEqual(expected);
  });
});
