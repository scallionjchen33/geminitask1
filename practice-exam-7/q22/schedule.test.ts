import { describe, test, expect } from 'vitest';
import { finishTime, describeVisibility, longestEvent, titlesFrom } from './schedule.ts';

describe('finishTime()', () => {
  test('uses the end time when given', () => {
    expect(finishTime(540, 570)).toBe(570);
  });
  test('defaults to a 60 minute event', () => {
    expect(finishTime(540)).toBe(600);
  });
  test('an end time of 0 is still an end time', () => {
    expect(finishTime(0, 0)).toBe(0);
  });
});

describe('describeVisibility()', () => {
  test('private', () => {
    expect(describeVisibility('private')).toBe('Only invited guests can see this event');
  });
  test('public', () => {
    expect(describeVisibility('public')).toBe('Everyone can see this event');
  });
});

describe('longestEvent()', () => {
  const short = { title: 'Short', start: 600, end: 615 };
  const long = { title: 'Long', start: 540, end: 660 };
  const noEnd = { title: 'Default', start: 100 };

  test('finds the longest', () => {
    expect(longestEvent([short, long, noEnd])).toStrictEqual(long);
  });
  test('events without an end time last 60 minutes', () => {
    expect(longestEvent([short, noEnd])).toStrictEqual(noEnd);
  });
  test('the first wins a tie', () => {
    const a = { title: 'A', start: 0, end: 30 };
    const b = { title: 'B', start: 100, end: 130 };
    expect(longestEvent([a, b])).toStrictEqual(a);
  });
  test('undefined for no events', () => {
    expect(longestEvent([])).toBeUndefined();
  });
});

describe('titlesFrom()', () => {
  test('keeps events starting at or after the time, in order', () => {
    const events = [
      { title: 'Early', start: 480 },
      { title: 'Noon', start: 720, end: 780 },
      { title: 'Late', start: 900 },
    ];
    expect(titlesFrom(events, 720)).toStrictEqual(['Noon', 'Late']);
    expect(titlesFrom(events, 1000)).toStrictEqual([]);
  });
});
