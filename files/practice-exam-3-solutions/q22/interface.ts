export interface Loan {
  loanId: number;
  title: string;
  member: string;
  returned: boolean;
}

export interface ErrorObject {
  error: string;
}
