import { describe, test, expect } from 'vitest';
import { isValidIsbn } from './isbn.ts';

describe('not a string', () => {
  test('throws', () => {
    expect(() => isValidIsbn(123 as unknown as string)).toThrow('ISBN must be a string');
  });
});

describe('ISBN-10', () => {
  test('valid', () => {
    expect(isValidIsbn('0306406152')).toBe(true);
  });
  test('valid with a check digit of X', () => {
    expect(isValidIsbn('080442957X')).toBe(true);
  });
  test('hyphens and spaces are ignored', () => {
    expect(isValidIsbn('0-306-40615-2')).toBe(true);
    expect(isValidIsbn('0 306 40615 2')).toBe(true);
  });
  test('wrong check digit', () => {
    expect(isValidIsbn('0306406153')).toBe(false);
  });
  test('wrong characters', () => {
    expect(isValidIsbn('ABCDEFGHIJ')).toBe(false);
  });
});

describe('ISBN-13', () => {
  test('valid', () => {
    expect(isValidIsbn('9780306406157')).toBe(true);
    expect(isValidIsbn('978-0-306-40615-7')).toBe(true);
  });
  test('wrong check digit', () => {
    expect(isValidIsbn('9780306406158')).toBe(false);
  });
  test('wrong characters', () => {
    expect(isValidIsbn('978030640615X')).toBe(false);
  });
});

describe('other lengths', () => {
  test('too short', () => {
    expect(isValidIsbn('12345')).toBe(false);
  });
  test('empty', () => {
    expect(isValidIsbn('')).toBe(false);
  });
});
