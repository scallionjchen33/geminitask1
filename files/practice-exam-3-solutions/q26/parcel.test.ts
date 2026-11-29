import { describe, test, expect } from 'vitest';
import { quoteParcel, Parcel } from './parcel';

const base: Parcel = {
  weightKg: 2, lengthCm: 30, widthCm: 20, heightCm: 10,
  destination: 'domestic', express: false, fragile: false,
};
const rejected = (reason: string) => ({ status: 'rejected', reason });
const ok = (price: number) => ({ status: 'ok', price });

describe('quoteParcel', () => {
  test('rejects zero weight (first operand of ||)', () => {
    expect(quoteParcel({ ...base, weightKg: 0 })).toStrictEqual(rejected('Invalid weight or dimensions'));
  });
  test('rejects zero volume (second operand of ||)', () => {
    expect(quoteParcel({ ...base, heightCm: 0 })).toStrictEqual(rejected('Invalid weight or dimensions'));
  });
  test('rejects too heavy', () => {
    expect(quoteParcel({ ...base, weightKg: 31 })).toStrictEqual(rejected('Parcel too heavy'));
  });
  test('rejects too large', () => {
    expect(quoteParcel({ ...base, widthCm: 151 })).toStrictEqual(rejected('Parcel too large'));
  });
  test('rejects express international', () => {
    expect(quoteParcel({ ...base, destination: 'international', express: true }))
      .toStrictEqual(rejected('Express not available internationally'));
  });
  test('domestic base price', () => {
    expect(quoteParcel(base)).toStrictEqual(ok(8));
  });
  test('international base price (not express)', () => {
    expect(quoteParcel({ ...base, destination: 'international' })).toStrictEqual(ok(25));
  });
  test('weight > 10 surcharge', () => {
    expect(quoteParcel({ ...base, weightKg: 12 })).toStrictEqual(ok(18));
  });
  test('weight > 5 surcharge', () => {
    expect(quoteParcel({ ...base, weightKg: 7 })).toStrictEqual(ok(13));
  });
  test('bulky surcharge', () => {
    expect(quoteParcel({ ...base, lengthCm: 100, widthCm: 100, heightCm: 11 })).toStrictEqual(ok(15));
  });
  test('fragile surcharge', () => {
    expect(quoteParcel({ ...base, fragile: true })).toStrictEqual(ok(14));
  });
  test('express domestic multiplier', () => {
    expect(quoteParcel({ ...base, express: true })).toStrictEqual(ok(12));
  });
});
