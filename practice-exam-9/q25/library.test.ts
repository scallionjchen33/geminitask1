import { describe, test, expect, beforeEach } from 'vitest';
import { clear, addBook, borrow, returnLoan, memberLoans } from './library.ts';

const e = (code: string) => expect.objectContaining({ error: code });

beforeEach(() => {
  clear();
});

describe('addBook', () => {
  test('success', () => {
    expect(addBook('Dune', 2)).toStrictEqual({ bookId: 1 });
    expect(addBook('Emma', 1)).toStrictEqual({ bookId: 2 });
  });
  test.each([[''], [5 as unknown as string]])('invalid title %j', title => {
    expect(addBook(title, 1)).toStrictEqual(e('INVALID_TITLE'));
  });
  test.each([[0], [-1], [1.5], [NaN]])('invalid copies %s', copies => {
    expect(addBook('Dune', copies)).toStrictEqual(e('INVALID_COPIES'));
  });
});

describe('borrow', () => {
  beforeEach(() => {
    addBook('Dune', 1); // 1
    addBook('Emma', 2); // 2
    addBook('Ulysses', 5); // 3
    addBook('Hamlet', 5); // 4
  });

  test('success and due date is 14 days later', () => {
    expect(borrow(1, 1, '2026-03-01')).toStrictEqual({ loanId: 1, dueDate: '2026-03-15' });
    expect(borrow(1, 2, '2026-12-25')).toStrictEqual({ loanId: 2, dueDate: '2027-01-08' });
  });
  test('leap year', () => {
    expect(borrow(1, 1, '2028-02-20')).toStrictEqual({ loanId: 1, dueDate: '2028-03-05' });
  });
  test.each([[0], [-2], [1.5], [NaN]])('invalid member %s', memberId => {
    expect(borrow(memberId, 1, '2026-03-01')).toStrictEqual(e('INVALID_MEMBER'));
  });
  test.each([['2026-02-30'], ['2026-3-1'], ['tomorrow'], [''], ['2026-13-01']])('invalid date %j', date => {
    expect(borrow(1, 1, date)).toStrictEqual(e('INVALID_DATE'));
  });
  test('unknown book', () => {
    expect(borrow(1, 99, '2026-03-01')).toStrictEqual(e('BOOK_NOT_FOUND'));
  });
  test('same member cannot borrow the same book twice', () => {
    borrow(1, 2, '2026-03-01');
    expect(borrow(1, 2, '2026-03-02')).toStrictEqual(e('ALREADY_BORROWED'));
  });
  test('loan limit of 3', () => {
    borrow(1, 1, '2026-03-01');
    borrow(1, 2, '2026-03-01');
    borrow(1, 3, '2026-03-01');
    expect(borrow(1, 4, '2026-03-01')).toStrictEqual(e('LOAN_LIMIT'));
  });
  test('no copies left', () => {
    borrow(1, 1, '2026-03-01');
    expect(borrow(2, 1, '2026-03-01')).toStrictEqual(e('NO_COPIES'));
  });
  test('returning a book frees a copy and a loan slot', () => {
    const first = borrow(1, 1, '2026-03-01') as { loanId: number };
    borrow(1, 2, '2026-03-01');
    borrow(1, 3, '2026-03-01');
    returnLoan(first.loanId);
    expect(borrow(2, 1, '2026-03-02')).toStrictEqual({ loanId: 4, dueDate: '2026-03-16' });
    expect(borrow(1, 4, '2026-03-02')).toStrictEqual({ loanId: 5, dueDate: '2026-03-16' });
  });
  test('a member can borrow a book again after returning it', () => {
    const first = borrow(1, 1, '2026-03-01') as { loanId: number };
    returnLoan(first.loanId);
    expect(borrow(1, 1, '2026-03-05')).toStrictEqual({ loanId: 2, dueDate: '2026-03-19' });
  });
  test('errors are checked in order', () => {
    borrow(1, 1, '2026-03-01'); // book 1 (one copy) is now out
    borrow(2, 2, '2026-03-01');
    borrow(2, 3, '2026-03-01');
    borrow(2, 4, '2026-03-01');
    // already borrowed beats loan limit
    expect(borrow(2, 2, '2026-03-02')).toStrictEqual(e('ALREADY_BORROWED'));
    // loan limit beats no copies
    expect(borrow(2, 1, '2026-03-02')).toStrictEqual(e('LOAN_LIMIT'));
    // invalid date beats unknown book, invalid member beats invalid date
    expect(borrow(1, 99, 'nope')).toStrictEqual(e('INVALID_DATE'));
    expect(borrow(0, 99, 'nope')).toStrictEqual(e('INVALID_MEMBER'));
  });
});

describe('returnLoan', () => {
  test('success then ALREADY_RETURNED', () => {
    addBook('Dune', 1);
    borrow(1, 1, '2026-03-01');
    expect(returnLoan(1)).toStrictEqual({});
    expect(returnLoan(1)).toStrictEqual(e('ALREADY_RETURNED'));
  });
  test('unknown loan', () => {
    expect(returnLoan(42)).toStrictEqual(e('LOAN_NOT_FOUND'));
  });
});

describe('memberLoans', () => {
  beforeEach(() => {
    addBook('Dune', 3); // 1
    addBook('Emma', 3); // 2
    addBook('Hamlet', 3); // 3
    borrow(1, 1, '2026-03-01'); // loan 1 due 03-15
    borrow(1, 2, '2026-03-10'); // loan 2 due 03-24
    borrow(1, 3, '2026-03-12'); // loan 3 due 03-26
    borrow(2, 1, '2026-03-01'); // loan 4 due 03-15
  });

  test('lists active loans in loanId order', () => {
    expect(memberLoans(1, false)).toStrictEqual({
      loans: [
        { loanId: 1, bookId: 1, title: 'Dune', dueDate: '2026-03-15' },
        { loanId: 2, bookId: 2, title: 'Emma', dueDate: '2026-03-24' },
        { loanId: 3, bookId: 3, title: 'Hamlet', dueDate: '2026-03-26' },
      ],
    });
  });
  test('returned loans are not listed', () => {
    returnLoan(2);
    expect((memberLoans(1, false) as { loans: { loanId: number }[] }).loans.map(l => l.loanId)).toStrictEqual([1, 3]);
  });
  test('member with no loans', () => {
    expect(memberLoans(7, false)).toStrictEqual({ loans: [] });
  });
  test('overdue only: due before today', () => {
    expect((memberLoans(1, true, '2026-03-25') as { loans: { loanId: number }[] }).loans.map(l => l.loanId)).toStrictEqual([1, 2]);
  });
  test('due today is not overdue', () => {
    expect(memberLoans(1, true, '2026-03-15')).toStrictEqual({ loans: [] });
    expect((memberLoans(1, true, '2026-03-16') as { loans: unknown[] }).loans).toHaveLength(1);
  });
  test('today is ignored when overdue is false', () => {
    expect((memberLoans(1, false, 'garbage') as { loans: unknown[] }).loans).toHaveLength(3);
  });
  test('errors', () => {
    expect(memberLoans(0, true, 'garbage')).toStrictEqual(e('INVALID_MEMBER'));
    expect(memberLoans(1, true)).toStrictEqual(e('INVALID_DATE'));
    expect(memberLoans(1, true, '2026-02-31')).toStrictEqual(e('INVALID_DATE'));
  });
});
