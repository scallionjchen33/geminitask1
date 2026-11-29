import { describe, test, expect, beforeEach } from 'vitest';
import { register, login, logout, getMe, changePassword, clear } from './auth.ts';

const err = (code: string) => ({ error: code, message: expect.any(String) });
const PASS = 'hunter2hunter2';
const tokenOf = (r: object) => (r as { token: string }).token;
const signUp = (email = 'ana@uni.edu', password = PASS) => register(email, password);
const signIn = (email = 'ana@uni.edu', password = PASS) => tokenOf(login(email, password));

beforeEach(() => {
  clear();
});

describe('register', () => {
  test('success > incrementing ids', () => {
    expect(signUp()).toStrictEqual({ userId: 1 });
    expect(signUp('ben@uni.edu')).toStrictEqual({ userId: 2 });
  });
  test.each(['', 'nope', 'a@b', 'a b@c.com'])('error > email "%s"', (email) => {
    expect(register(email, PASS)).toStrictEqual(err('INVALID_EMAIL'));
  });
  test.each(['short1', 'onlyletters', '12345678', ''])('error > password "%s"', (password) => {
    expect(register('ana@uni.edu', password)).toStrictEqual(err('INVALID_PASSWORD'));
  });
  test('error > email taken (case-insensitive)', () => {
    signUp('ana@uni.edu');
    expect(signUp('ANA@uni.edu')).toStrictEqual(err('EMAIL_TAKEN'));
  });
});

describe('login', () => {
  beforeEach(() => {
    signUp();
  });

  test('success > returns a token', () => {
    expect(login('ana@uni.edu', PASS)).toStrictEqual({ token: expect.any(String) });
  });
  test('email is case-insensitive', () => {
    expect(login('ANA@UNI.EDU', PASS)).toStrictEqual({ token: expect.any(String) });
  });
  test('every login creates a different token', () => {
    expect(signIn()).not.toBe(signIn());
  });
  test('error > wrong password and unknown email give the SAME error', () => {
    expect(login('ana@uni.edu', 'wrongpass1')).toStrictEqual(err('INVALID_CREDENTIALS'));
    expect(login('nobody@uni.edu', PASS)).toStrictEqual(err('INVALID_CREDENTIALS'));
  });
});

describe('getMe', () => {
  test('success', () => {
    signUp();
    expect(getMe(signIn())).toStrictEqual({ userId: 1, email: 'ana@uni.edu' });
  });
  test('returns the right user when several exist', () => {
    signUp(); signUp('ben@uni.edu');
    expect(getMe(signIn('ben@uni.edu'))).toStrictEqual({ userId: 2, email: 'ben@uni.edu' });
  });
  test('error > missing or unknown token', () => {
    expect(getMe(undefined)).toStrictEqual(err('INVALID_TOKEN'));
    expect(getMe('not-a-token')).toStrictEqual(err('INVALID_TOKEN'));
  });
});

describe('logout', () => {
  beforeEach(() => {
    signUp();
  });

  test('success > the token stops working', () => {
    const token = signIn();
    expect(logout(token)).toStrictEqual({});
    expect(getMe(token)).toStrictEqual(err('INVALID_TOKEN'));
    expect(logout(token)).toStrictEqual(err('INVALID_TOKEN'));
  });
  test('only that session is logged out', () => {
    const phone = signIn();
    const laptop = signIn();
    logout(phone);
    expect(getMe(laptop)).toMatchObject({ userId: 1 });
  });
  test('error > no token', () => {
    expect(logout(undefined)).toStrictEqual(err('INVALID_TOKEN'));
  });
});

describe('changePassword', () => {
  let token: string;
  beforeEach(() => {
    signUp();
    token = signIn();
  });

  test('success > can log in with the new password only', () => {
    expect(changePassword(token, PASS, 'newpass123')).toStrictEqual({});
    expect(login('ana@uni.edu', PASS)).toStrictEqual(err('INVALID_CREDENTIALS'));
    expect(login('ana@uni.edu', 'newpass123')).toStrictEqual({ token: expect.any(String) });
  });
  test('success > the current session stays valid, OTHER sessions are logged out', () => {
    const other = signIn();
    changePassword(token, PASS, 'newpass123');
    expect(getMe(token)).toMatchObject({ userId: 1 });
    expect(getMe(other)).toStrictEqual(err('INVALID_TOKEN'));
  });
  test("other users' sessions are untouched", () => {
    signUp('ben@uni.edu');
    const ben = signIn('ben@uni.edu');
    changePassword(token, PASS, 'newpass123');
    expect(getMe(ben)).toMatchObject({ userId: 2 });
  });
  test('error > invalid token', () => {
    expect(changePassword(undefined, PASS, 'newpass123')).toStrictEqual(err('INVALID_TOKEN'));
    expect(changePassword('bad', PASS, 'newpass123')).toStrictEqual(err('INVALID_TOKEN'));
  });
  test('error > wrong old password', () => {
    expect(changePassword(token, 'wrongpass1', 'newpass123')).toStrictEqual(err('WRONG_PASSWORD'));
  });
  test('error > new password not valid', () => {
    expect(changePassword(token, PASS, 'short1')).toStrictEqual(err('INVALID_PASSWORD'));
  });
  test('error > new password same as old', () => {
    expect(changePassword(token, PASS, PASS)).toStrictEqual(err('SAME_PASSWORD'));
  });
  test('error order > token, wrong password, invalid, same', () => {
    expect(changePassword('bad', 'x', 'y')).toStrictEqual(err('INVALID_TOKEN'));
    expect(changePassword(token, 'wrongpass1', 'y')).toStrictEqual(err('WRONG_PASSWORD'));
    expect(changePassword(token, PASS, 'y')).toStrictEqual(err('INVALID_PASSWORD'));
  });
  test('a failed change does not log out other sessions', () => {
    const other = signIn();
    changePassword(token, PASS, PASS);
    expect(getMe(other)).toMatchObject({ userId: 1 });
  });
});

describe('clear', () => {
  test('returns {} and removes users and sessions', () => {
    signUp();
    const token = signIn();
    expect(clear()).toStrictEqual({});
    expect(getMe(token)).toStrictEqual(err('INVALID_TOKEN'));
    expect(signUp()).toStrictEqual({ userId: 1 });
  });
});
