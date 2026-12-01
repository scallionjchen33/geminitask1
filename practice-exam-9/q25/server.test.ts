import { describe, test, expect, beforeEach } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

///////////////////////////////////////////////////////////////////////////////
// Request Helpers
///////////////////////////////////////////////////////////////////////////////

const wrap = (res: { statusCode: number | string, getJSON: () => any }) => ({
  status: res.statusCode as number,
  body: res.getJSON(),
});

const clear = () => wrap(request('DELETE', SERVER_URL + '/clear'));

const addBook = (title: string, copies: number) =>
  wrap(request('POST', SERVER_URL + '/book/add', { json: { title, copies } }));

const borrow = (memberId: number, bookId: number, date: string) =>
  wrap(request('POST', SERVER_URL + '/loan/borrow', { json: { memberId, bookId, date } }));

const returnLoan = (loanId: number) =>
  wrap(request('POST', SERVER_URL + `/loan/${loanId}/return`));

const loansOf = (memberId: number, overdue?: boolean, today?: string) => {
  const qs: Record<string, string> = {};
  if (overdue !== undefined) qs.overdue = String(overdue);
  if (today !== undefined) qs.today = today;
  return wrap(request('GET', SERVER_URL + `/member/${memberId}/loans`, { qs }));
};

const error = (code: string) => expect.objectContaining({ error: code });

beforeEach(() => {
  clear();
});

describe('DELETE /clear', () => {
  test('returns 200 {}', () => {
    expect(clear()).toStrictEqual({ status: 200, body: {} });
  });
});

describe('POST /book/add', () => {
  test('success', () => {
    expect(addBook('Dune', 2)).toStrictEqual({ status: 200, body: { bookId: 1 } });
  });
  test('invalid title -> 400', () => {
    const r = addBook('', 2);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_TITLE'));
  });
  test('invalid copies -> 400', () => {
    const r = addBook('Dune', 0);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_COPIES'));
  });
});

describe('POST /loan/borrow', () => {
  beforeEach(() => {
    addBook('Dune', 1);
    addBook('Emma', 5);
    addBook('Hamlet', 5);
    addBook('Ulysses', 5);
  });

  test('success', () => {
    expect(borrow(1, 1, '2026-03-01')).toStrictEqual({ status: 200, body: { loanId: 1, dueDate: '2026-03-15' } });
  });
  test('invalid member -> 400', () => {
    const r = borrow(0, 1, '2026-03-01');
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_MEMBER'));
  });
  test('invalid date -> 400', () => {
    const r = borrow(1, 1, '2026-02-30');
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_DATE'));
  });
  test('unknown book -> 404', () => {
    const r = borrow(1, 99, '2026-03-01');
    expect(r.status).toBe(404);
    expect(r.body).toStrictEqual(error('BOOK_NOT_FOUND'));
  });
  test('already borrowed -> 409', () => {
    borrow(1, 2, '2026-03-01');
    const r = borrow(1, 2, '2026-03-02');
    expect(r.status).toBe(409);
    expect(r.body).toStrictEqual(error('ALREADY_BORROWED'));
  });
  test('loan limit -> 409', () => {
    borrow(1, 2, '2026-03-01');
    borrow(1, 3, '2026-03-01');
    borrow(1, 4, '2026-03-01');
    const r = borrow(1, 1, '2026-03-01');
    expect(r.status).toBe(409);
    expect(r.body).toStrictEqual(error('LOAN_LIMIT'));
  });
  test('no copies -> 409', () => {
    borrow(1, 1, '2026-03-01');
    const r = borrow(2, 1, '2026-03-01');
    expect(r.status).toBe(409);
    expect(r.body).toStrictEqual(error('NO_COPIES'));
  });
});

describe('POST /loan/:loanId/return', () => {
  beforeEach(() => {
    addBook('Dune', 1);
    borrow(1, 1, '2026-03-01');
  });

  test('success', () => {
    expect(returnLoan(1)).toStrictEqual({ status: 200, body: {} });
  });
  test('unknown loan -> 404', () => {
    const r = returnLoan(99);
    expect(r.status).toBe(404);
    expect(r.body).toStrictEqual(error('LOAN_NOT_FOUND'));
  });
  test('already returned -> 409', () => {
    returnLoan(1);
    const r = returnLoan(1);
    expect(r.status).toBe(409);
    expect(r.body).toStrictEqual(error('ALREADY_RETURNED'));
  });
});

describe('GET /member/:memberId/loans', () => {
  beforeEach(() => {
    addBook('Dune', 3);
    addBook('Emma', 3);
    borrow(1, 1, '2026-03-01'); // due 03-15
    borrow(1, 2, '2026-03-10'); // due 03-24
  });

  test('all active loans', () => {
    expect(loansOf(1)).toStrictEqual({
      status: 200,
      body: {
        loans: [
          { loanId: 1, bookId: 1, title: 'Dune', dueDate: '2026-03-15' },
          { loanId: 2, bookId: 2, title: 'Emma', dueDate: '2026-03-24' },
        ],
      },
    });
  });
  test('overdue only', () => {
    const r = loansOf(1, true, '2026-03-20');
    expect(r.status).toBe(200);
    expect(r.body.loans.map((l: { loanId: number }) => l.loanId)).toStrictEqual([1]);
  });
  test('overdue=false is the same as no filter', () => {
    expect(loansOf(1, false).body.loans).toHaveLength(2);
  });
  test('returned loans disappear', () => {
    returnLoan(1);
    expect(loansOf(1).body.loans).toHaveLength(1);
  });
  test('invalid member -> 400', () => {
    const r = loansOf(0);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_MEMBER'));
  });
  test('overdue without a valid today -> 400', () => {
    const r = loansOf(1, true);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_DATE'));
  });
});
