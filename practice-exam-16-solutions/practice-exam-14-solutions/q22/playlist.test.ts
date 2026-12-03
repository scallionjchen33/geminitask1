import { describe, test, expect } from 'vitest';
import {
  Track, totalSeconds, formatDuration, longestTrack, titlesByGenre, albumOf, addTrack,
} from './playlist.ts';

const a: Track = { title: 'Dawn', artist: 'Ivy', seconds: 125, genre: 'pop' };
const b: Track = { title: 'Blue Room', artist: 'Kai', seconds: 300, genre: 'jazz', album: 'Late' };
const c: Track = { title: 'Storm', artist: 'Ivy', seconds: 61, genre: 'pop', album: 'Weather' };

describe('playlist', () => {
  test('totalSeconds', () => {
    expect(totalSeconds([a, b, c])).toStrictEqual(486);
    expect(totalSeconds([])).toStrictEqual(0);
  });
  test('formatDuration', () => {
    expect(formatDuration(65)).toStrictEqual('1:05');
    expect(formatDuration(600)).toStrictEqual('10:00');
    expect(formatDuration(59)).toStrictEqual('0:59');
  });
  test('longestTrack', () => {
    expect(longestTrack([a, b, c])).toStrictEqual(b);
    expect(longestTrack([])).toStrictEqual(undefined);
  });
  test('titlesByGenre', () => {
    expect(titlesByGenre([a, b, c], 'pop')).toStrictEqual(['Dawn', 'Storm']);
    expect(titlesByGenre([a, b, c], 'rock')).toStrictEqual([]);
  });
  test('albumOf', () => {
    expect(albumOf(a)).toStrictEqual('Single');
    expect(albumOf(b)).toStrictEqual('Late');
  });
  test('addTrack does not mutate', () => {
    const original = [a];
    const result = addTrack(original, b);
    expect(result).toStrictEqual([a, b]);
    expect(original).toStrictEqual([a]);
  });
});
