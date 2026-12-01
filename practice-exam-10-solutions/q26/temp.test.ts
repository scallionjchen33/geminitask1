import { describe, test, expect } from 'vitest';
import { convert } from './temp.ts';

describe('conversions', () => {
  test.each([
    ['C to C', 25, 'C', 'C', 25],
    ['C to F', 100, 'C', 'F', 212],
    ['C to K', 0, 'C', 'K', 273.15],
    ['F to C', 212, 'F', 'C', 100],
    ['F to K', 32, 'F', 'K', 273.15],
    ['K to C', 300, 'K', 'C', 26.85],
    ['K to F', 273.15, 'K', 'F', 32],
  ])('%s', (_name, value, from, to, expected) => {
    expect(convert(value, from, to)).toBe(expected);
  });
});

describe('errors', () => {
  test('value is not a number', () => {
    expect(() => convert('5' as unknown as number, 'C', 'F')).toThrow('Value must be a number');
  });
  test('value is NaN', () => {
    expect(() => convert(NaN, 'C', 'F')).toThrow('Value must be a number');
  });
  test('unknown from unit', () => {
    expect(() => convert(5, 'X', 'C')).toThrow("Unknown unit 'X'");
  });
  test('below absolute zero', () => {
    expect(() => convert(-300, 'C', 'K')).toThrow('Below absolute zero');
  });
  test('unknown to unit', () => {
    expect(() => convert(5, 'C', 'Z')).toThrow("Unknown unit 'Z'");
  });
});
