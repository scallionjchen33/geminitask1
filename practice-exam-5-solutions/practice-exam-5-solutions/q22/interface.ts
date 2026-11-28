export type AccountType = 'savings' | 'cheque';

export interface Account {
  accountId: number;
  owner: string;
  type: AccountType;
  balance: number;
}

export interface ErrorObject {
  error: string;
}
