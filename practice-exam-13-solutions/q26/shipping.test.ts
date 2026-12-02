import { describe, test, expect } from 'vitest';
import { shippingCost } from './shipping.ts';

describe('valid quotes', () => {
  test.each([
    ['local, light', 2, 'local', false, 5],
    ['national, light', 5, 'national', false, 10],
    ['international, light', 3, 'international', false, 25],
    ['heavy parcels add $2 per extra kg (rounded up)', 7.2, 'national', false, 16],
    ['exactly 30 kg is accepted', 30, 'local', false, 55],
    ['express costs 1.5 times as much', 2, 'local', true, 7.5],
    ['express and heavy', 6, 'national', true, 18],
  ])('%s', (_name, weight, zone, express, expected) => {
    expect(shippingCost(weight, zone, express)).toBe(expected);
  });
});

describe('invalid input', () => {
  test.each([
    ['zero', 0],
    ['negative', -1],
    ['NaN', NaN],
    ['not a number', '2' as unknown as number],
  ])('%s weight', (_name, weight) => {
    expect(() => shippingCost(weight, 'local', false)).toThrow('Invalid weight');
  });
  test('too heavy', () => {
    expect(() => shippingCost(30.5, 'local', false)).toThrow('Too heavy');
  });
  test('invalid zone', () => {
    expect(() => shippingCost(2, 'moon', false)).toThrow('Invalid zone');
  });
  test('no express to international', () => {
    expect(() => shippingCost(2, 'international', true)).toThrow('Express not available');
  });
});
