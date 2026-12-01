/**
 * Checks whether a string is a valid ISBN-10 or ISBN-13.
 * Hyphens and spaces are ignored. Returns false for anything that isn't valid.
 * Throws an Error('ISBN must be a string') if the input is not a string.
 */
export function isValidIsbn(isbn: string): boolean {
  if (typeof isbn !== 'string') {
    throw new Error('ISBN must be a string');
  }

  const digits = isbn.replace(/[-\s]/g, '');
  if (digits.length === 10) {
    return isValidIsbn10(digits);
  }
  if (digits.length === 13) {
    return isValidIsbn13(digits);
  }
  return false;
}

// 9 digits then a digit or 'X' (which means 10). The weighted sum (weights 10 down to 1) must be a multiple of 11.
function isValidIsbn10(digits: string): boolean {
  if (!/^[0-9]{9}[0-9X]$/.test(digits)) {
    return false;
  }
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    const value = digits[i] === 'X' ? 10 : Number(digits[i]);
    sum += value * (10 - i);
  }
  return sum % 11 === 0;
}

// 13 digits. Digits are weighted 1, 3, 1, 3 ... and the sum must be a multiple of 10.
function isValidIsbn13(digits: string): boolean {
  if (!/^[0-9]{13}$/.test(digits)) {
    return false;
  }
  let sum = 0;
  for (let i = 0; i < 13; i++) {
    sum += Number(digits[i]) * (i % 2 === 0 ? 1 : 3);
  }
  return sum % 10 === 0;
}
