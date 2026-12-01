import { describe, test, expect } from 'vitest';
import { encode, decode } from './rle.ts';

describe('encode', () => {
  test('runs of letters', () => {
    expect(encode('aaabcc')).toBe('a3b1c2');
  });
  test('empty', () => {
    expect(encode('')).toBe('');
  });
  test('a single letter', () => {
    expect(encode('z')).toBe('z1');
  });
  test('not a string', () => {
    expect(() => encode(5 as unknown as string)).toThrow('Text must be a string');
  });
  test('not lowercase letters', () => {
    expect(() => encode('abC')).toThrow('Only lowercase letters are allowed');
  });
});

describe('decode', () => {
  test('runs of letters', () => {
    expect(decode('a3b1c2')).toBe('aaabcc');
  });
  test('multi-digit counts', () => {
    expect(decode('x12')).toBe('xxxxxxxxxxxx');
  });
  test('empty', () => {
    expect(decode('')).toBe('');
  });
  test('not a string', () => {
    expect(() => decode(5 as unknown as string)).toThrow('Encoded text must be a string');
  });
  test('invalid encoding', () => {
    expect(() => decode('abc')).toThrow('Invalid encoding');
  });
  test('zero count', () => {
    expect(() => decode('a0')).toThrow('Count cannot be zero');
  });
});
