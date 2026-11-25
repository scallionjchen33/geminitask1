export type LoanOutcome = 'APPROVED' | 'CONDITIONAL' | 'REJECTED';

export interface LoanApplication {
  creditScore: number;
  annualIncome: number;
  requestedAmount: number;
  existingDebt: number;
  disqualified: boolean;
}

export function evaluateLoan(app: LoanApplication): LoanOutcome {
  if (app.disqualified) {
    return 'REJECTED';
  }
  if (app.creditScore < 580) {
    return 'REJECTED';
  }
  if (app.existingDebt > app.annualIncome * 2) {
    return 'REJECTED';
  }

  if (app.creditScore >= 750 && app.requestedAmount <= app.annualIncome * 3) {
    return 'APPROVED';
  }
  if (app.creditScore >= 650 && app.requestedAmount <= app.annualIncome * 2) {
    return 'APPROVED';
  }
  if (app.requestedAmount <= app.annualIncome) {
    return 'CONDITIONAL';
  }

  return 'REJECTED';
}
