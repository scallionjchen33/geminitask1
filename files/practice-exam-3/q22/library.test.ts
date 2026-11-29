import { describe, test, expect, beforeEach } from 'vitest';
import { findLoan, borrowBook, returnBook, clear } from './library.ts';

beforeEach(() => {
  clear();
});

describe('borrowBook()', () => {
  test('success > returns loanId', () => {
    expect(borrowBook('Dune', 'Ana')).toStrictEqual({ loanId: expect.any(Number) });
  });

  test('error > book already on loan', () => {
    borrowBook('Dune', 'Ana');
    expect(borrowBook('Dune', 'Ben')).toStrictEqual({ error: expect.any(String) });
  });

  test('success > can re-borrow after it is returned', () => {
    const { loanId } = borrowBook('Dune', 'Ana') as { loanId: number };
    returnBook(loanId, 0);
    expect(borrowBook('Dune', 'Ben')).toStrictEqual({ loanId: expect.any(Number) });
  });
});

describe('findLoan()', () => {
  test('success > finds existing loan', () => {
    const { loanId } = borrowBook('Dune', 'Ana') as { loanId: number };
    expect(findLoan(loanId)).toStrictEqual({ loanId, title: 'Dune', member: 'Ana', returned: false });
  });

  test('error > undefined for unknown loan', () => {
    expect(findLoan(999)).toBeUndefined();
  });
});

describe('returnBook()', () => {
  let loanId: number;
  beforeEach(() => {
    loanId = (borrowBook('Dune', 'Ana') as { loanId: number }).loanId;
  });

  test('success > no fine when on time', () => {
    expect(returnBook(loanId, 0)).toStrictEqual({ fine: 0 });
  });

  test('success > 50c per day late', () => {
    expect(returnBook(loanId, 4)).toStrictEqual({ fine: 2 });
  });

  test('error > invalid loan id', () => {
    expect(returnBook(loanId + 1, 0)).toStrictEqual({ error: expect.any(String) });
  });
});
