import { describe, test, expect } from 'vitest';
import { parkingFee } from './parking.ts';

describe('parkingFee', () => {
  test('first 15 minutes are free', () => {
    expect(parkingFee(15, 'car', false)).toStrictEqual(0);
  });
  test('zero minutes', () => {
    expect(parkingFee(0, 'truck', true)).toStrictEqual(0);
  });
  test('car part hour rounds up', () => {
    expect(parkingFee(16, 'car', false)).toStrictEqual(4);
  });
  test('car two hours', () => {
    expect(parkingFee(120, 'car', false)).toStrictEqual(8);
  });
  test('car capped', () => {
    expect(parkingFee(480, 'car', false)).toStrictEqual(30);
  });
  test('car with permit', () => {
    expect(parkingFee(120, 'car', true)).toStrictEqual(4);
  });
  test('motorbike', () => {
    expect(parkingFee(61, 'motorbike', false)).toStrictEqual(4);
  });
  test('motorbike capped', () => {
    expect(parkingFee(1440, 'motorbike', false)).toStrictEqual(15);
  });
  test('motorbike with permit', () => {
    expect(parkingFee(61, 'motorbike', true)).toStrictEqual(2);
  });
  test('truck', () => {
    expect(parkingFee(60, 'truck', false)).toStrictEqual(8);
  });
  test('truck capped', () => {
    expect(parkingFee(480, 'truck', false)).toStrictEqual(50);
  });
  test('truck permit gives no discount', () => {
    expect(parkingFee(60, 'truck', true)).toStrictEqual(8);
  });
  test('negative minutes', () => {
    expect(() => parkingFee(-1, 'car', false)).toThrow('Invalid minutes');
  });
  test('fractional minutes', () => {
    expect(() => parkingFee(10.5, 'car', false)).toThrow('Invalid minutes');
  });
  test('too long', () => {
    expect(() => parkingFee(1441, 'car', false)).toThrow('Maximum stay is 24 hours');
  });
  test('bad vehicle', () => {
    expect(() => parkingFee(60, 'bus' as never, false)).toThrow('Invalid vehicle');
  });
});
