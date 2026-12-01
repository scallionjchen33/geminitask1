///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export type TransactionType = 'deposit' | 'transfer-in' | 'transfer-out';

export interface Transaction {
  type: TransactionType;
  amount: number;
  balanceAfter: number;
}

export interface Account {
  accountId: number;
  owner: string;
  balance: number; // in cents
  transactions: Transaction[]; // oldest first
}

export interface ErrorObject {
  error: string;
  message: string;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data and helpers (done for you)
///////////////////////////////////////////////////////////////////////////////

let accounts: Account[] = [];
let nextAccountId = 1;

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

const err = (error: string, message: string): ErrorObject => ({ error, message });

// Amounts are whole numbers of cents and must be at least 1
const isValidAmount = (amount: unknown): boolean => Number.isInteger(amount) && (amount as number) > 0;

const findAccount = (accountId: number): Account | undefined => accounts.find(a => a.accountId === accountId);

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

export function clear(): Record<string, never> {
  accounts = [];
  nextAccountId = 1;
  return {};
}

/**
 * Opens an account with a balance of 0. Errors: INVALID_OWNER (not a string, or empty)
 */
export function createAccount(owner: string): { accountId: number } | ErrorObject {
  if (typeof owner !== 'string' || owner === '') {
    return err('INVALID_OWNER', 'Owner cannot be empty');
  }
  const account: Account = { accountId: nextAccountId++, owner, balance: 0, transactions: [] };
  accounts.push(account);
  return { accountId: account.accountId };
}

/**
 * Adds money to an account and records a 'deposit' transaction.
 * Errors (in this order): INVALID_AMOUNT, ACCOUNT_NOT_FOUND
 */
export function deposit(accountId: number, amount: number): { balance: number } | ErrorObject {
  if (!isValidAmount(amount)) {
    return err('INVALID_AMOUNT', 'Amount must be a whole number of cents, at least 1');
  }
  const account = findAccount(accountId);
  if (!account) {
    return err('ACCOUNT_NOT_FOUND', 'Account does not exist');
  }
  account.balance += amount;
  account.transactions.push({ type: 'deposit', amount, balanceAfter: account.balance });
  return { balance: account.balance };
}

/**
 * Moves money between two accounts. The sender gets a 'transfer-out' transaction and the receiver
 * a 'transfer-in' transaction. If there is any error NOTHING changes.
 * Errors (in this order): INVALID_AMOUNT, SAME_ACCOUNT (fromId equals toId), ACCOUNT_NOT_FOUND (either
 * account), INSUFFICIENT_FUNDS (the sender's balance is less than amount)
 */
export function transfer(fromId: number, toId: number, amount: number): { fromBalance: number, toBalance: number } | ErrorObject {
  if (!isValidAmount(amount)) {
    return err('INVALID_AMOUNT', 'Amount must be a whole number of cents, at least 1');
  }
  if (fromId === toId) {
    return err('SAME_ACCOUNT', 'Cannot transfer to the same account');
  }
  const from = findAccount(fromId);
  const to = findAccount(toId);
  if (!from || !to) {
    return err('ACCOUNT_NOT_FOUND', 'Account does not exist');
  }
  if (from.balance < amount) {
    return err('INSUFFICIENT_FUNDS', 'Not enough money in the sender account');
  }

  from.balance -= amount;
  to.balance += amount;
  from.transactions.push({ type: 'transfer-out', amount, balanceAfter: from.balance });
  to.transactions.push({ type: 'transfer-in', amount, balanceAfter: to.balance });
  return { fromBalance: from.balance, toBalance: to.balance };
}

/**
 * Lists an account's transactions, MOST RECENT FIRST, one page at a time.
 * `limit` (default DEFAULT_LIMIT) is how many to return and `offset` (default 0) is how many to skip.
 * `total` is the number of transactions the account has altogether.
 * Errors (in this order): ACCOUNT_NOT_FOUND, INVALID_PAGINATION (limit is not a whole number from
 * 1 to MAX_LIMIT, or offset is not a whole number of 0 or more)
 */
export function transactions(accountId: number, limit?: number, offset?: number): { transactions: Transaction[], total: number } | ErrorObject {
  const account = findAccount(accountId);
  if (!account) {
    return err('ACCOUNT_NOT_FOUND', 'Account does not exist');
  }
  const pageSize = limit ?? DEFAULT_LIMIT;
  const skip = offset ?? 0;
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > MAX_LIMIT || !Number.isInteger(skip) || skip < 0) {
    return err('INVALID_PAGINATION', 'limit must be 1-50 and offset must be 0 or more');
  }

  const newestFirst = [...account.transactions].reverse();
  return { transactions: newestFirst.slice(skip, skip + pageSize), total: newestFirst.length };
}
