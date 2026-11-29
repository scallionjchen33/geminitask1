import { describe, test, expect } from 'vitest';
import { evaluateRpn } from './rpn.ts';

describe('evaluateRpn', () => {
  test('addition', () => {
    expect(evaluateRpn('3 4 +')).toBe(7);
  });
  test('subtraction (operand order matters)', () => {
    expect(evaluateRpn('10 4 -')).toBe(6);
  });
  test('multiplication', () => {
    expect(evaluateRpn('2 5 *')).toBe(10);
  });
  test('division', () => {
    expect(evaluateRpn('8 2 /')).toBe(4);
  });
  test('decimals and negatives', () => {
    expect(evaluateRpn('3.5 2 *')).toBe(7);
    expect(evaluateRpn('-3 2 +')).toBe(-1);
  });
  test('longer expression with extra spaces', () => {
    expect(evaluateRpn('  5 1 2 +   4 * + ')).toBe(17);
  });
  test('division by zero throws', () => {
    expect(() => evaluateRpn('1 0 /')).toThrow('Division by zero');
  });
  test('not enough operands throws', () => {
    expect(() => evaluateRpn('1 +')).toThrow('Not enough operands');
  });
  test('unknown token throws', () => {
    expect(() => evaluateRpn('1 2 x')).toThrow("Unknown token 'x'");
  });
  test('leftover values throw', () => {
    expect(() => evaluateRpn('1 2')).toThrow('Malformed expression');
  });
  test('empty expression throws', () => {
    expect(() => evaluateRpn('')).toThrow('Malformed expression');
  });
});
