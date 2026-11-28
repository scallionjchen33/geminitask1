///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export type Strength = 'weak' | 'medium' | 'strong';

export interface PasswordResult {
  valid: boolean;
  strength: Strength;
  issues: string[];
}

///////////////////////////////////////////////////////////////////////////////
// Data
///////////////////////////////////////////////////////////////////////////////

const examplePassword = 'Correct-Horse-Battery-9';

///////////////////////////////////////////////////////////////////////////////
// Function
///////////////////////////////////////////////////////////////////////////////

export function checkPassword(password: string, username: string): PasswordResult {
  const issues: string[] = [];

  if (password.length < 8) {
    issues.push('too short');
  }

  if (username !== '' && password.toLowerCase().includes(username.toLowerCase())) {
    issues.push('contains username');
  }

  if (!/[0-9]/.test(password)) {
    issues.push('needs a digit');
  }

  if (!/[A-Z]/.test(password)) {
    issues.push('needs an uppercase letter');
  }

  // Any problem at all makes the password invalid
  if (issues.length > 0) {
    return { valid: false, strength: 'weak', issues };
  }

  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  if (password.length >= 14 && hasSymbol) {
    return { valid: true, strength: 'strong', issues };
  }

  if (password.length >= 12 || hasSymbol) {
    return { valid: true, strength: 'medium', issues };
  }

  return { valid: true, strength: 'weak', issues };
}
