import { describe, test, expect } from 'vitest';
import { isLeapYear, daysInMonth, dayOfYear, daysBetween } from './calendar';

describe('isLeapYear', () => {
  test.each([[2024, true], [2000, true], [2023, false], [1900, false], [2100, false], [2400, true], [2026, false]])('%d => %s', (year, expected) => {
    expect(isLeapYear(year)).toBe(expected);
  });
});

describe('daysInMonth', () => {
  test.each([
    [2024, 2, 29], [2023, 2, 28], [1900, 2, 28], [2023, 4, 30], [2023, 6, 30], [2023, 9, 30],
    [2023, 11, 30], [2023, 1, 31], [2023, 7, 31], [2023, 12, 31],
  ])('%d month %d => %d', (year, month, expected) => {
    expect(daysInMonth(year, month)).toBe(expected);
  });
  test.each([[0], [13], [1.5], [-1], [NaN]])('invalid month %s', month => {
    expect(() => daysInMonth(2024, month)).toThrow('Invalid month');
  });
});

describe('dayOfYear', () => {
  test.each([
    ['2026-01-01', 1], ['2026-12-31', 365], ['2028-12-31', 366], ['2028-03-01', 61], ['2027-03-01', 60], ['2026-07-04', 185],
  ])('%s => %d', (date, expected) => {
    expect(dayOfYear(date)).toBe(expected);
  });
  test('leap day', () => {
    expect(dayOfYear('2028-02-29')).toBe(60);
  });
  test.each([['2026-02-29'], ['2026-13-01'], ['2026-00-10'], ['2026-04-31'], ['2026-05-00'], ['2026-1-1'], ['abcd'], [''], ['2026-01-01x']])('invalid %j', date => {
    expect(() => dayOfYear(date)).toThrow('Invalid date');
  });
});

describe('daysBetween', () => {
  test.each([
    ['2026-01-01', '2026-01-01', 0],
    ['2026-01-01', '2026-12-31', 364],
    ['2026-12-25', '2027-01-01', 7],
    ['2028-02-28', '2028-03-01', 2],
    ['2027-03-01', '2028-03-01', 366],
    ['2026-03-01', '2027-03-01', 365],
    ['2000-01-01', '2100-01-01', 36525],
  ])('%s to %s => %d', (from, to, expected) => {
    expect(daysBetween(from, to)).toBe(expected);
  });
  test('negative when going backwards', () => {
    expect(daysBetween('2028-03-01', '2027-03-01')).toBe(-366);
    expect(daysBetween('2026-01-02', '2026-01-01')).toBe(-1);
  });
  test('invalid dates throw', () => {
    expect(() => daysBetween('2026-02-30', '2026-03-01')).toThrow('Invalid date');
    expect(() => daysBetween('2026-03-01', 'nope')).toThrow('Invalid date');
  });
});
