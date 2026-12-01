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

const create = (owner: string) =>
  wrap(request('POST', SERVER_URL + '/account/create', { json: { owner } }));

const deposit = (accountId: number, amount: number) =>
  wrap(request('POST', SERVER_URL + `/account/${accountId}/deposit`, { json: { amount } }));

const transfer = (fromId: number, toId: number, amount: number) =>
  wrap(request('POST', SERVER_URL + '/transfer', { json: { fromId, toId, amount } }));

const history = (accountId: number, limit?: number, offset?: number) => {
  const qs: Record<string, number> = {};
  if (limit !== undefined) qs.limit = limit;
  if (offset !== undefined) qs.offset = offset;
  return wrap(request('GET', SERVER_URL + `/account/${accountId}/transactions`, { qs }));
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

describe('POST /account/create', () => {
  test('success', () => {
    expect(create('Amy')).toStrictEqual({ status: 200, body: { accountId: 1 } });
  });
  test('invalid owner -> 400', () => {
    const r = create('');
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_OWNER'));
  });
});

describe('POST /account/:accountId/deposit', () => {
  beforeEach(() => {
    create('Amy');
  });
  test('success', () => {
    expect(deposit(1, 500)).toStrictEqual({ status: 200, body: { balance: 500 } });
  });
  test('invalid amount -> 400', () => {
    const r = deposit(1, -5);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_AMOUNT'));
  });
  test('unknown account -> 404', () => {
    const r = deposit(9, 5);
    expect(r.status).toBe(404);
    expect(r.body).toStrictEqual(error('ACCOUNT_NOT_FOUND'));
  });
});

describe('POST /transfer', () => {
  beforeEach(() => {
    create('Amy');
    create('Bob');
    deposit(1, 1000);
  });
  test('success', () => {
    expect(transfer(1, 2, 300)).toStrictEqual({ status: 200, body: { fromBalance: 700, toBalance: 300 } });
  });
  test('invalid amount -> 400', () => {
    expect(transfer(1, 2, 0).status).toBe(400);
  });
  test('same account -> 400', () => {
    const r = transfer(1, 1, 5);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('SAME_ACCOUNT'));
  });
  test('unknown account -> 404', () => {
    const r = transfer(1, 9, 5);
    expect(r.status).toBe(404);
    expect(r.body).toStrictEqual(error('ACCOUNT_NOT_FOUND'));
  });
  test('insufficient funds -> 409', () => {
    const r = transfer(1, 2, 5000);
    expect(r.status).toBe(409);
    expect(r.body).toStrictEqual(error('INSUFFICIENT_FUNDS'));
  });
});

describe('GET /account/:accountId/transactions', () => {
  beforeEach(() => {
    create('Amy');
    create('Bob');
    deposit(1, 1000);
    transfer(1, 2, 300);
  });
  test('defaults: most recent first', () => {
    expect(history(1)).toStrictEqual({
      status: 200,
      body: {
        transactions: [
          { type: 'transfer-out', amount: 300, balanceAfter: 700 },
          { type: 'deposit', amount: 1000, balanceAfter: 1000 },
        ],
        total: 2,
      },
    });
  });
  test('limit only, and offset only', () => {
    expect(history(1, 1).body.transactions).toHaveLength(1);
    expect(history(1, undefined, 1).body.transactions).toStrictEqual([{ type: 'deposit', amount: 1000, balanceAfter: 1000 }]);
  });
  test('limit and offset', () => {
    expect(history(1, 1, 1).body).toStrictEqual({ transactions: [{ type: 'deposit', amount: 1000, balanceAfter: 1000 }], total: 2 });
  });
  test('unknown account -> 404', () => {
    expect(history(9).status).toBe(404);
  });
  test('invalid pagination -> 400', () => {
    const r = history(1, 0);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_PAGINATION'));
    expect(history(1, 5, -1).status).toBe(400);
  });
});
