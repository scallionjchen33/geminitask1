import { describe, test, expect } from 'vitest';
import { calculateFine, Member } from './fines.ts';

const standard: Member = { tier: 'standard', hasWaiver: false };
const premium: Member = { tier: 'premium', hasWaiver: false };

describe('calculateFine', () => {
  test('negative days is an error', () => {
    expect(calculateFine('book', -1, standard)).toStrictEqual({ error: 'Invalid number of days late' });
  });
  test('non-integer days is an error', () => {
    expect(calculateFine('book', 1.5, standard)).toStrictEqual({ error: 'Invalid number of days late' });
  });
  test('on time means no fine', () => {
    expect(calculateFine('book', 0, standard)).toStrictEqual({ fine: 0 });
  });
  test('waiver means no fine', () => {
    expect(calculateFine('laptop', 5, { tier: 'standard', hasWaiver: true })).toStrictEqual({ fine: 0 });
  });
  test('book rate', () => {
    expect(calculateFine('book', 4, standard)).toStrictEqual({ fine: 2 });
  });
  test('dvd rate', () => {
    expect(calculateFine('dvd', 4, standard)).toStrictEqual({ fine: 4 });
  });
  test('laptop rate', () => {
    expect(calculateFine('laptop', 2, standard)).toStrictEqual({ fine: 10 });
  });
  test('premium members pay half', () => {
    expect(calculateFine('book', 10, premium)).toStrictEqual({ fine: 2.5 });
  });
  test('non-laptop fines are capped at 20', () => {
    expect(calculateFine('book', 100, standard)).toStrictEqual({ fine: 20 });
  });
  test('laptop fines are capped at 100', () => {
    expect(calculateFine('laptop', 30, standard)).toStrictEqual({ fine: 100 });
  });
});
