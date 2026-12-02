import { describe, test, expect } from 'vitest';
import { classifyTriangle } from './triangle.ts';

describe('valid triangles', () => {
  test('equilateral', () => {
    expect(classifyTriangle(2, 2, 2)).toBe('equilateral');
  });
  test.each([
    ['first two equal', 2, 2, 3],
    ['last two equal', 3, 2, 2],
    ['first and last equal', 2, 3, 2],
  ])('isosceles: %s', (_name, a, b, c) => {
    expect(classifyTriangle(a, b, c)).toBe('isosceles');
  });
  test('right scalene (sides in any order)', () => {
    expect(classifyTriangle(3, 4, 5)).toBe('right scalene');
    expect(classifyTriangle(5, 3, 4)).toBe('right scalene');
  });
  test('scalene', () => {
    expect(classifyTriangle(4, 5, 6)).toBe('scalene');
  });
});

describe('invalid input', () => {
  test.each([
    ['zero', 0, 1, 1],
    ['negative', 1, -1, 1],
    ['infinite', 1, 1, Infinity],
    ['NaN', NaN, 1, 1],
    ['not a number', '3' as unknown as number, 4, 5],
  ])('%s side', (_name, a, b, c) => {
    expect(() => classifyTriangle(a, b, c)).toThrow('Sides must be positive numbers');
  });
  test('not a triangle', () => {
    expect(() => classifyTriangle(1, 2, 3)).toThrow('Not a triangle');
    expect(() => classifyTriangle(1, 1, 5)).toThrow('Not a triangle');
  });
});
