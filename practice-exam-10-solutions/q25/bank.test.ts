import { describe, test, expect, beforeEach } from 'vitest';
import { clear, createAccount, deposit, transfer, transactions } from './bank.ts';

const e = (code: string) => expect.objectContaining({ error: code });

beforeEach(() => {
  clear();
});

describe('createAccount', () => {
  test('success', () => {
    expect(createAccount('Amy')).toStrictEqual({ accountId: 1 });
    expect(createAccount('Bob')).toStrictEqual({ accountId: 2 });
  });
  test.each([[''], [7 as unknown as string]])('invalid owner %j', owner => {
    expect(createAccount(owner)).toStrictEqual(e('INVALID_OWNER'));
  });
});

describe('deposit', () => {
  beforeEach(() => {
    createAccount('Amy');
  });
  test('adds to the balance', () => {
    expect(deposit(1, 500)).toStrictEqual({ balance: 500 });
    expect(deposit(1, 250)).toStrictEqual({ balance: 750 });
  });
  test.each([[0], [-5], [1.5], [NaN]])('invalid amount %s', amount => {
    expect(deposit(1, amount)).toStrictEqual(e('INVALID_AMOUNT'));
  });
  test('unknown account', () => {
    expect(deposit(9, 100)).toStrictEqual(e('ACCOUNT_NOT_FOUND'));
  });
  test('amount is checked before the account', () => {
    expect(deposit(9, 0)).toStrictEqual(e('INVALID_AMOUNT'));
  });
});

describe('transfer', () => {
  beforeEach(() => {
    createAccount('Amy'); // 1
    createAccount('Bob'); // 2
    deposit(1, 1000);
  });
  test('moves money', () => {
    expect(transfer(1, 2, 300)).toStrictEqual({ fromBalance: 700, toBalance: 300 });
    expect(transfer(2, 1, 100)).toStrictEqual({ fromBalance: 200, toBalance: 800 });
  });
  test('can move the whole balance', () => {
    expect(transfer(1, 2, 1000)).toStrictEqual({ fromBalance: 0, toBalance: 1000 });
  });
  test('insufficient funds changes nothing', () => {
    expect(transfer(1, 2, 1001)).toStrictEqual(e('INSUFFICIENT_FUNDS'));
    expect(deposit(1, 1)).toStrictEqual({ balance: 1001 });
    expect(deposit(2, 1)).toStrictEqual({ balance: 1 });
  });
  test('errors in order', () => {
    expect(transfer(1, 1, 0)).toStrictEqual(e('INVALID_AMOUNT'));
    expect(transfer(9, 9, 5)).toStrictEqual(e('SAME_ACCOUNT'));
    expect(transfer(1, 9, 5)).toStrictEqual(e('ACCOUNT_NOT_FOUND'));
    expect(transfer(9, 1, 5)).toStrictEqual(e('ACCOUNT_NOT_FOUND'));
    expect(transfer(9, 1, 5000)).toStrictEqual(e('ACCOUNT_NOT_FOUND'));
  });
});

describe('transactions', () => {
  beforeEach(() => {
    createAccount('Amy'); // 1
    createAccount('Bob'); // 2
    deposit(1, 1000);
    transfer(1, 2, 300);
    deposit(1, 50);
  });

  test('most recent first', () => {
    expect(transactions(1)).toStrictEqual({
      transactions: [
        { type: 'deposit', amount: 50, balanceAfter: 750 },
        { type: 'transfer-out', amount: 300, balanceAfter: 700 },
        { type: 'deposit', amount: 1000, balanceAfter: 1000 },
      ],
      total: 3,
    });
  });
  test('the receiver sees transfer-in', () => {
    expect(transactions(2)).toStrictEqual({
      transactions: [{ type: 'transfer-in', amount: 300, balanceAfter: 300 }],
      total: 1,
    });
  });
  test('limit and offset', () => {
    const page = transactions(1, 1, 1) as { transactions: { type: string }[], total: number };
    expect(page.transactions).toStrictEqual([{ type: 'transfer-out', amount: 300, balanceAfter: 700 }]);
    expect(page.total).toBe(3);
  });
  test('offset past the end', () => {
    expect(transactions(1, 5, 10)).toStrictEqual({ transactions: [], total: 3 });
  });
  test('an account with no transactions', () => {
    createAccount('Cy');
    expect(transactions(3)).toStrictEqual({ transactions: [], total: 0 });
  });
  test('default limit is 10', () => {
    for (let i = 0; i < 12; i++) {
      deposit(2, 1);
    }
    expect((transactions(2) as { transactions: unknown[] }).transactions).toHaveLength(10);
    expect((transactions(2) as { total: number }).total).toBe(13);
  });
  test('unknown account', () => {
    expect(transactions(9)).toStrictEqual(e('ACCOUNT_NOT_FOUND'));
  });
  test.each([[0, 0], [51, 0], [1.5, 0], [10, -1], [10, 0.5], [NaN, 0]])('invalid pagination (%s, %s)', (limit, offset) => {
    expect(transactions(1, limit, offset)).toStrictEqual(e('INVALID_PAGINATION'));
  });
  test('the limit of 50 is allowed', () => {
    expect(transactions(1, 50, 0)).toStrictEqual(expect.objectContaining({ total: 3 }));
  });
  test('account is checked before pagination', () => {
    expect(transactions(9, 0, 0)).toStrictEqual(e('ACCOUNT_NOT_FOUND'));
  });
});
