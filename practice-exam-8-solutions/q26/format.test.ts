import { describe, test, expect } from 'vitest';
import { formatDuration } from './format.ts';

describe('invalid input', () => {
  test('negative', () => {
    expect(() => formatDuration(-1)).toThrow('Invalid number of seconds');
  });
  test('not a whole number', () => {
    expect(() => formatDuration(1.5)).toThrow('Invalid number of seconds');
  });
});

describe('short format', () => {
  test('zero', () => {
    expect(formatDuration(0)).toBe('0s');
  });
  test('seconds only', () => {
    expect(formatDuration(45)).toBe('45s');
  });
  test('minutes only', () => {
    expect(formatDuration(120)).toBe('2m');
  });
  test('hours only', () => {
    expect(formatDuration(3600)).toBe('1h');
  });
  test('all three parts', () => {
    expect(formatDuration(3725)).toBe('1h 2m 5s');
  });
});

describe('long format', () => {
  test('zero', () => {
    expect(formatDuration(0, true)).toBe('0 seconds');
  });
  test('singular', () => {
    expect(formatDuration(3661, true)).toBe('1 hour 1 minute 1 second');
  });
  test('plural', () => {
    expect(formatDuration(7322, true)).toBe('2 hours 2 minutes 2 seconds');
  });
});
