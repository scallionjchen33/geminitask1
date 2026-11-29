///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export type Category = 'groceries' | 'travel' | 'gambling' | 'crypto' | 'other';
export type Decision = 'approve' | 'review' | 'decline';

export interface Account {
  homeCountry: string;
  dailyTotal: number;
  trusted: boolean;
  frozen: boolean;
}

export interface Transaction {
  amount: number;
  country: string;
  // 0-23
  hour: number;
  merchantCategory: Category;
}

///////////////////////////////////////////////////////////////////////////////
// Data
///////////////////////////////////////////////////////////////////////////////

const sampleAccount: Account = {
  homeCountry: 'AU',
  dailyTotal: 120,
  trusted: false,
  frozen: false,
};

///////////////////////////////////////////////////////////////////////////////
// Function
///////////////////////////////////////////////////////////////////////////////

export function assessTransaction(account: Account, tx: Transaction): Decision {
  if (account.frozen) {
    return 'decline';
  }

  if (tx.amount <= 0) {
    return 'decline';
  }

  // Small purchases on trusted accounts skip risk scoring
  if (account.trusted && tx.amount < 100) {
    return 'approve';
  }

  let risk = 0;

  if (tx.country !== account.homeCountry) {
    risk += 2;
  }

  if (tx.hour < 5 || tx.hour >= 23) {
    risk += 1;
  }

  if (tx.merchantCategory === 'gambling' || tx.merchantCategory === 'crypto') {
    risk += 2;
  }

  if (account.dailyTotal + tx.amount > 5000) {
    risk += 3;
  }

  if (risk >= 5) {
    return 'decline';
  }
  if (risk >= 2) {
    return 'review';
  }
  return 'approve';
}
