import { createHash, randomBytes, randomUUID } from 'crypto';

///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export interface User {
  userId: number;
  email: string;
  salt: string;
  passwordHash: string;
}

export interface ErrorObject {
  error: string;
  message: string;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data
///////////////////////////////////////////////////////////////////////////////

const users: User[] = [];
// Maps a session token to the userId it belongs to. A user may have several tokens.
const sessions = new Map<string, number>();
let nextUserId = 1;

const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const err = (error: string, message: string): ErrorObject => ({ error, message });

// Passwords are never stored: only a salted SHA-256 hash is.
const hashPassword = (password: string, salt: string): string =>
  createHash('sha256').update(salt + password).digest('hex');

// A valid password has at least 8 characters, a letter and a digit
const isValidPassword = (password: string): boolean =>
  typeof password === 'string' && password.length >= 8 && /[A-Za-z]/.test(password) && /[0-9]/.test(password);

const findByEmail = (email: string): User | undefined =>
  users.find(u => typeof email === 'string' && u.email.toLowerCase() === email.toLowerCase());

const findByToken = (token: string | undefined): User | undefined => {
  const userId = token === undefined ? undefined : sessions.get(token);
  return users.find(u => u.userId === userId);
};

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

export function register(email: string, password: string): { userId: number } | ErrorObject {
  if (typeof email !== 'string' || !emailRegex.test(email)) {
    return err('INVALID_EMAIL', 'Email is not valid');
  }
  if (!isValidPassword(password)) {
    return err('INVALID_PASSWORD', 'Password needs 8+ characters including a letter and a digit');
  }
  if (findByEmail(email)) {
    return err('EMAIL_TAKEN', 'That email is already registered');
  }

  const userId = nextUserId++;
  const salt = randomBytes(8).toString('hex');
  users.push({ userId, email, salt, passwordHash: hashPassword(password, salt) });
  return { userId };
}

/**
 * Log in. Unknown email and wrong password give the SAME error (so attackers can't
 * tell which emails exist). Every successful login creates a NEW token.
 */
export function login(email: string, password: string): { token: string } | ErrorObject {
  const user = findByEmail(email);
  if (!user || typeof password !== 'string' || hashPassword(password, user.salt) !== user.passwordHash) {
    return err('INVALID_CREDENTIALS', 'Email or password is incorrect');
  }
  const token = randomUUID();
  sessions.set(token, user.userId);
  return { token };
}

/**
 * Log out. Only the token that is used is invalidated - other sessions of the same user stay valid.
 * @param token - value of the `token` header (may be undefined)
 */
export function logout(token: string | undefined): Record<string, never> | ErrorObject {
  if (token === undefined || !sessions.has(token)) {
    return err('INVALID_TOKEN', 'Token is missing or not valid');
  }
  sessions.delete(token);
  return {};
}

/**
 * Get the logged-in user's profile.
 */
export function getMe(token: string | undefined): { userId: number; email: string } | ErrorObject {
  const user = findByToken(token);
  if (!user) {
    return err('INVALID_TOKEN', 'Token is missing or not valid');
  }
  return { userId: user.userId, email: user.email };
}

/**
 * Change the logged-in user's password. On success every OTHER session of that user
 * is logged out, but the session that made the request stays valid.
 */
export function changePassword(
  token: string | undefined, oldPassword: string, newPassword: string
): Record<string, never> | ErrorObject {
  const user = findByToken(token);
  if (!user || token === undefined) {
    return err('INVALID_TOKEN', 'Token is missing or not valid');
  }
  if (typeof oldPassword !== 'string' || hashPassword(oldPassword, user.salt) !== user.passwordHash) {
    return err('WRONG_PASSWORD', 'The old password is incorrect');
  }
  if (!isValidPassword(newPassword)) {
    return err('INVALID_PASSWORD', 'Password needs 8+ characters including a letter and a digit');
  }
  if (newPassword === oldPassword) {
    return err('SAME_PASSWORD', 'The new password must be different');
  }

  user.salt = randomBytes(8).toString('hex');
  user.passwordHash = hashPassword(newPassword, user.salt);
  for (const [otherToken, userId] of sessions) {
    if (userId === user.userId && otherToken !== token) {
      sessions.delete(otherToken);
    }
  }
  return {};
}

export function clear() {
  users.length = 0;
  sessions.clear();
  nextUserId = 1;
  return {};
}
