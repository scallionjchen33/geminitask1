import { describe, test, expect } from 'vitest';
import { checkPassword } from './password.ts';

describe('checkPassword', () => {
  test('too short (and empty username is skipped)', () => {
    expect(checkPassword('Ab1', '')).toStrictEqual({ valid: false, strength: 'weak', issues: ['too short'] });
  });
  test('contains the username (case-insensitive)', () => {
    expect(checkPassword('ALICE-pass1X', 'alice')).toStrictEqual({
      valid: false, strength: 'weak', issues: ['contains username'],
    });
  });
  test('no digit', () => {
    expect(checkPassword('Abcdefghij', 'zed')).toStrictEqual({ valid: false, strength: 'weak', issues: ['needs a digit'] });
  });
  test('no uppercase letter', () => {
    expect(checkPassword('abcdefg1h', 'zed')).toStrictEqual({
      valid: false, strength: 'weak', issues: ['needs an uppercase letter'],
    });
  });
  test('strong: 14+ characters with a symbol', () => {
    expect(checkPassword('Abcdefghij12345!', 'zed')).toStrictEqual({ valid: true, strength: 'strong', issues: [] });
  });
  test('14+ characters but no symbol is only medium', () => {
    expect(checkPassword('Abcdefghij1234', 'zed')).toStrictEqual({ valid: true, strength: 'medium', issues: [] });
  });
  test('medium: short but has a symbol', () => {
    expect(checkPassword('Abcdef1!', 'zed')).toStrictEqual({ valid: true, strength: 'medium', issues: [] });
  });
  test('weak but valid: 8 characters, no symbol', () => {
    expect(checkPassword('Abcdefg1', 'zed')).toStrictEqual({ valid: true, strength: 'weak', issues: [] });
  });
});
