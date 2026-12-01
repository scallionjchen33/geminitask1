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
// TODO: complete me!
return { accountId: -1 };
}

/**
 * Adds money to an account and records a 'deposit' transaction.
 * Errors (in this order): INVALID_AMOUNT, ACCOUNT_NOT_FOUND
 */
export function deposit(accountId: number, amount: number): { balance: number } | ErrorObject {
// TODO: complete me!
return { balance: -1 };
}

/**
 * Moves money between two accounts. The sender gets a 'transfer-out' transaction and the receiver
 * a 'transfer-in' transaction. If there is any error NOTHING changes.
 * Errors (in this order): INVALID_AMOUNT, SAME_ACCOUNT (fromId equals toId), ACCOUNT_NOT_FOUND (either
 * account), INSUFFICIENT_FUNDS (the sender's balance is less than amount)
 */
export function transfer(fromId: number, toId: number, amount: number): { fromBalance: number, toBalance: number } | ErrorObject {
// TODO: complete me!
return { fromBalance: -1, toBalance: -1 };
}

/**
 * Lists an account's transactions, MOST RECENT FIRST, one page at a time.
 * `limit` (default DEFAULT_LIMIT) is how many to return and `offset` (default 0) is how many to skip.
 * `total` is the number of transactions the account has altogether.
 * Errors (in this order): ACCOUNT_NOT_FOUND, INVALID_PAGINATION (limit is not a whole number from
 * 1 to MAX_LIMIT, or offset is not a whole number of 0 or more)
 */
export function transactions(accountId: number, limit?: number, offset?: number): { transactions: Transaction[], total: number } | ErrorObject {
// TODO: complete me!
return { transactions: [], total: 0 };
}
