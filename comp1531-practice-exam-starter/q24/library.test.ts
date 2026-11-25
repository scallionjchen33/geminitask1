import { describe, test, expect, beforeEach } from 'vitest';
import { bookAdd, bookList, bookSearch, bookRemove, clear } from './library';

beforeEach(() => {
  clear();
});

describe('bookAdd', () => {
  test('successfully adds a book', () => {
    const res = bookAdd('1984', 'George Orwell', 'Fiction', 1949, true);
    expect(res).toStrictEqual({ bookId: 1 });
  });
});
