import { describe, test, expect } from 'vitest';
import { addTrack, byGenre, longest, totalSeconds, genreCounts } from './playlist.ts';

const a = { title: 'A', artist: 'X', seconds: 200, genre: 'rock' as const };
const b = { title: 'B', artist: 'Y', seconds: 300, genre: 'pop' as const };
const c = { title: 'C', artist: 'Z', seconds: 300 };

describe('addTrack()', () => {
  test('adds to the end and leaves the original alone', () => {
    const list = [a];
    expect(addTrack(list, b)).toStrictEqual([a, b]);
    expect(list).toStrictEqual([a]);
  });
});

describe('byGenre()', () => {
  test('keeps only one genre', () => {
    expect(byGenre([a, b, c], 'pop')).toStrictEqual([b]);
  });
  test('none match', () => {
    expect(byGenre([a, b, c], 'jazz')).toStrictEqual([]);
  });
});

describe('longest()', () => {
  test('first wins a tie', () => {
    expect(longest([a, b, c])).toStrictEqual(b);
  });
  test('empty playlist', () => {
    expect(longest([])).toBeUndefined();
  });
});

describe('totalSeconds()', () => {
  test('adds up', () => {
    expect(totalSeconds([a, b, c])).toBe(800);
    expect(totalSeconds([])).toBe(0);
  });
});

describe('genreCounts()', () => {
  test('counts per genre with a default', () => {
    expect(genreCounts([a, b, c, a])).toStrictEqual({ rock: 2, pop: 1, none: 1 });
  });
  test('empty', () => {
    expect(genreCounts([])).toStrictEqual({});
  });
});
