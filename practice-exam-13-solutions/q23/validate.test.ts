import { describe, test, expect } from 'vitest';
import { validatePassword, validateEmail, validateRegistration } from './validate';

describe('validatePassword()', () => {
  test.each([
    ['Passw0rdOK', []],
    ['Abcdef12', []],
    ['abc', ['Too short', 'Needs a digit', 'Needs an uppercase letter']],
    ['', ['Too short', 'Needs a digit', 'Needs an uppercase letter', 'Needs a lowercase letter']],
    ['Pass word1', ['No spaces allowed']],
    ['password1', ['Needs an uppercase letter']],
    ['PASSWORD1', ['Needs a lowercase letter']],
    ['Password', ['Needs a digit']],
    ['Pass1', ['Too short']],
    ['a b', ['Too short', 'Needs a digit', 'Needs an uppercase letter', 'No spaces allowed']],
    ['12345678', ['Needs an uppercase letter', 'Needs a lowercase letter']],
  ])('validatePassword(%j)', (password, expected) => {
    expect(validatePassword(password)).toStrictEqual(expected);
  });
});

describe('validateEmail()', () => {
  test.each([
    'amy@example.com',
    'a.b-c_1@uni.edu.au',
    'x@y.io',
    'A1@B2.COM',
    'first.last@mail.example.org',
  ])('valid: %j', email => {
    expect(validateEmail(email)).toBe(true);
  });
  test.each([
    '',
    'amy',
    'amy@example',
    'amy@@example.com',
    'a@b@example.com',
    '@example.com',
    'amy@example.c',
    'amy@.com',
    'amy@example..com',
    'amy @example.com',
    'amy@exa mple.com',
    'amy@example.com ',
    'a+b@example.com',
    'amy@example.c0m',
    'amy@exam_ple.com',
  ])('invalid: %j', email => {
    expect(validateEmail(email)).toBe(false);
  });
});

describe('validateRegistration()', () => {
  const good = { username: 'amy_01', email: 'amy@example.com', password: 'Passw0rdOK', age: 20 };

  test('a valid form does nothing', () => {
    expect(() => validateRegistration(good)).not.toThrow();
    expect(validateRegistration(good)).toBeUndefined();
  });

  test.each([
    ['ab'],
    ['a'.repeat(16)],
    ['1amy'],
    ['am y'],
    ['amy-01'],
    [''],
  ])('invalid username %j', username => {
    expect(() => validateRegistration({ ...good, username })).toThrow('Invalid username');
  });
  test('username boundaries are valid', () => {
    expect(() => validateRegistration({ ...good, username: 'abc' })).not.toThrow();
    expect(() => validateRegistration({ ...good, username: 'a'.repeat(15) })).not.toThrow();
    expect(() => validateRegistration({ ...good, username: 'A_1' })).not.toThrow();
  });
  test('username of the wrong type', () => {
    expect(() => validateRegistration({ ...good, username: 123 as unknown as string })).toThrow('Invalid username');
    expect(() => validateRegistration({ ...good, username: undefined as unknown as string })).toThrow('Invalid username');
  });

  test.each([['amy@example'], ['amy'], ['']])('invalid email %j', email => {
    expect(() => validateRegistration({ ...good, email })).toThrow('Invalid email');
  });
  test('email of the wrong type', () => {
    expect(() => validateRegistration({ ...good, email: null as unknown as string })).toThrow('Invalid email');
  });

  test.each([['short1A'], ['alllowercase1'], ['NoDigitsHere'], ['Has Space1x']])('invalid password %j', password => {
    expect(() => validateRegistration({ ...good, password })).toThrow('Invalid password');
  });
  test('password of the wrong type', () => {
    expect(() => validateRegistration({ ...good, password: 12345678 as unknown as string })).toThrow('Invalid password');
  });

  test.each([[12], [121], [20.5], [-1], [NaN]])('invalid age %j', age => {
    expect(() => validateRegistration({ ...good, age })).toThrow('Invalid age');
  });
  test('age boundaries are valid', () => {
    expect(() => validateRegistration({ ...good, age: 13 })).not.toThrow();
    expect(() => validateRegistration({ ...good, age: 120 })).not.toThrow();
  });
  test('age of the wrong type', () => {
    expect(() => validateRegistration({ ...good, age: '20' as unknown as number })).toThrow('Invalid age');
  });

  test('the FIRST invalid field is reported', () => {
    expect(() => validateRegistration({ username: '1', email: 'x', password: 'x', age: 1 })).toThrow('Invalid username');
    expect(() => validateRegistration({ username: 'amy', email: 'x', password: 'x', age: 1 })).toThrow('Invalid email');
    expect(() => validateRegistration({ username: 'amy', email: 'a@b.co', password: 'x', age: 1 })).toThrow('Invalid password');
  });
});
