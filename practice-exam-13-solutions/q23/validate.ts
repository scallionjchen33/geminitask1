// DO NOT MODIFY THE FUNCTION PROTOTYPES

export interface Registration {
  username: string;
  email: string;
  password: string;
  age: number;
}

/**
 * Check a password and list every rule it breaks. The rules are checked in this order
 * and each broken rule adds its message to the array:
 *   1. At least 8 characters long                    -> 'Too short'
 *   2. Contains a digit (0-9)                        -> 'Needs a digit'
 *   3. Contains an upper case letter (A-Z)           -> 'Needs an uppercase letter'
 *   4. Contains a lower case letter (a-z)            -> 'Needs a lowercase letter'
 *   5. Contains no spaces                            -> 'No spaces allowed'
 *
 * @param {string} password - The password to check
 * @returns {string[]} - The messages of the broken rules (an empty array if the password is fine)
 *
 * @example
 * validatePassword('Passw0rdOK')  // => []
 * validatePassword('abc')         // => ['Too short', 'Needs a digit', 'Needs an uppercase letter']
 * validatePassword('Pass word1')  // => ['No spaces allowed']
 */
export function validatePassword(password: string): string[] {
  const problems: string[] = [];
  if (password.length < 8) {
    problems.push('Too short');
  }
  if (!/[0-9]/.test(password)) {
    problems.push('Needs a digit');
  }
  if (!/[A-Z]/.test(password)) {
    problems.push('Needs an uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    problems.push('Needs a lowercase letter');
  }
  if (password.includes(' ')) {
    problems.push('No spaces allowed');
  }
  return problems;
}

/**
 * Is this a valid email address? A valid email address is:
 *   - a local part of one or more letters, digits, dots (.), underscores (_) or hyphens (-)
 *   - then exactly one '@'
 *   - then a domain made of one or more labels followed by a dot, where a label is one or more
 *     letters, digits or hyphens
 *   - ending in a final part of at least 2 letters (like 'com' or 'au')
 * No spaces are allowed anywhere. You do not need to handle any other rule.
 *
 * @param {string} email - The text to check
 * @returns {boolean} - True if it is a valid email address
 *
 * @example
 * validateEmail('amy@example.com')   // => true
 * validateEmail('a.b-c_1@uni.edu.au') // => true
 * validateEmail('amy@example')       // => false
 * validateEmail('amy@@example.com')  // => false
 * validateEmail('@example.com')      // => false
 * validateEmail('amy@example.c')     // => false
 */
export function validateEmail(email: string): boolean {
  return /^[A-Za-z0-9._-]+@([A-Za-z0-9-]+\.)+[A-Za-z]{2,}$/.test(email);
}

/**
 * Validate a registration form. Throws an Error for the FIRST invalid field, checking in this order:
 *   1. username - 3 to 15 characters: letters, digits or underscores, starting with a letter
 *                 -> throws Error('Invalid username')
 *   2. email    - must satisfy validateEmail                   -> throws Error('Invalid email')
 *   3. password - must break none of the rules of validatePassword -> throws Error('Invalid password')
 *   4. age      - a whole number from 13 to 120 (inclusive)    -> throws Error('Invalid age')
 * A field that is missing, or is not the right type (e.g. a number as a username), is invalid.
 * Does nothing if every field is valid.
 *
 * @param {Registration} form - The form to check
 * @returns {void}
 */
export function validateRegistration(form: Registration): void {
  const { username, email, password, age } = form;
  if (typeof username !== 'string' || !/^[A-Za-z][A-Za-z0-9_]{2,14}$/.test(username)) {
    throw new Error('Invalid username');
  }
  if (typeof email !== 'string' || !validateEmail(email)) {
    throw new Error('Invalid email');
  }
  if (typeof password !== 'string' || validatePassword(password).length > 0) {
    throw new Error('Invalid password');
  }
  if (typeof age !== 'number' || !Number.isInteger(age) || age < 13 || age > 120) {
    throw new Error('Invalid age');
  }
}
