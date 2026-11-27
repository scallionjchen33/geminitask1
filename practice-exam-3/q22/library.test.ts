import { test, expect } from 'vitest';
import { lateFee, titlesBy, isValidIsbn, oldestBook } from './library';
const books = [
  { title: 'A', author: 'X', year: 2001 },
  { title: 'B', author: 'Y', year: 1999 },
  { title: 'C', author: 'X', year: 2010 },
];
test('q22', () => {
  expect(lateFee(4, true)).toBe(2);
  expect(lateFee(-3, false)).toBe(0);
  expect(titlesBy(books, 'X')).toStrictEqual(['A', 'C']);
  expect(isValidIsbn('9780131103627')).toBe(true);
  expect(isValidIsbn('978013110362')).toBe(false);
  expect(oldestBook(books)).toStrictEqual(books[1]);
  expect(oldestBook([])).toBe(null);
});
