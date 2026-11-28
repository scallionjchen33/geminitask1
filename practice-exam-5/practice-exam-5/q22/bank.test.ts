import { describe, test, expect, beforeEach } from 'vitest';
import { openAccount, deposit, getBalance, clear } from './bank.ts';

beforeEach(() => {
  clear();
});

describe('openAccount()', () => {
  test('success > returns accountId', () => {
    expect(openAccount('Ana', 'savings')).toStrictEqual({ accountId: expect.any(Number) });
  });

  test('error > empty owner', () => {
    expect(openAccount('', 'cheque')).toStrictEqual({ error: expect.any(String) });
  });

  test('new accounts start at 0', () => {
    const { accountId } = openAccount('Ana', 'savings') as { accountId: number };
    expect(getBalance(accountId)).toBe(0);
  });
});

describe('deposit()', () => {
  let accountId: number;
  beforeEach(() => {
    accountId = (openAccount('Ana', 'cheque') as { accountId: number }).accountId;
  });

  test('success > returns the new balance', () => {
    expect(deposit(accountId, 50)).toStrictEqual({ balance: 50 });
    expect(deposit(accountId, 25)).toStrictEqual({ balance: 75 });
  });

  test('error > invalid account', () => {
    expect(deposit(accountId + 1, 10)).toStrictEqual({ error: expect.any(String) });
  });

  test.each([0, -5])('error > amount %s is not positive', (amount) => {
    expect(deposit(accountId, amount)).toStrictEqual({ error: expect.any(String) });
  });
});

describe('getBalance()', () => {
  test('undefined for an unknown account', () => {
    expect(getBalance(999)).toBeUndefined();
  });
});
