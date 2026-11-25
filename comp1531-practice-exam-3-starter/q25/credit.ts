export type Decision = 'PLATINUM' | 'GOLD' | 'STANDARD' | 'REJECTED';

export interface CreditProfile {
  annualIncome: number;
  creditScore: number;
  existingDebt: number;
  hasDefaultHistory: boolean;
}

export function evaluateCreditCard(profile: CreditProfile): Decision {
  if (profile.hasDefaultHistory) {
    return 'REJECTED';
  }
  if (profile.existingDebt > 50000) {
    return 'REJECTED';
  }
  if (profile.annualIncome >= 120000 && profile.creditScore >= 750) {
    return 'PLATINUM';
  }
  if (profile.annualIncome >= 70000 && profile.creditScore >= 650) {
    return 'GOLD';
  }
  if (profile.annualIncome >= 40000 && profile.creditScore >= 550) {
    return 'STANDARD';
  }
  return 'REJECTED';
}
