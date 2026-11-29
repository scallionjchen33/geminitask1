let accounts: account[] = [];

type account = {
  owner: string;
  type: 'savings' | 'cheque';
  accountId: number;
  balance: number;
};
/**
 * Open a new bank account. The balance starts at 0.
 * @param {string} owner - The name of the account owner (must not be empty)
 * @param {'savings' | 'cheque'} type - The type of account
 * @returns {{ accountId: number } | { error: string }} - The new accountId on success,
 * or an error object if the owner is empty.
 */
export function openAccount(owner: string, type: 'savings' | 'cheque'): { accountId: number } | { error: string } {
  if (owner === '') {
    return { error: 'Owner cannot be empty' };
  }
  const accountId = accounts.length + 1;
  accounts.push({ accountId: accountId, owner: owner, type: type, balance: 0 });
  return { accountId: accountId };
}

/**
 * Deposit money into an account.
 * @param {number} accountId - The id of the account
 * @param {number} amount - The amount to deposit (must be greater than 0)
 * @returns {{ balance: number } | { error: string }} - The new balance on success,
 * or an error object if the account does not exist or the amount is not positive.
 */
export function deposit(accountId: number, amount: number): { balance: number } | { error: string } {
  const account = accounts.find(a => a.accountId === accountId);
  if (!account) {
    return { error: 'Invalid account id' };
  }
  if (amount <= 0) {
    return { error: 'Amount must be positive' };
  }
  account.balance += amount;
  return { balance: account.balance };
}

/**
 * Get the current balance of an account.
 * @param {number} accountId - The id of the account
 * @returns {number | undefined} - The balance, or undefined if the account does not exist.
 */
export function getBalance(accountId: number): number | undefined {
  const account = accounts.find(a => a.accountId === accountId);
  return account?.balance;
}

/**
 * Clear all accounts
 * @returns {{}} - empty object
 */
export function clear() {
  accounts = [];
  return {};
}
