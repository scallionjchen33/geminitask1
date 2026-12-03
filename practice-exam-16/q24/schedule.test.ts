import { describe, test, expect } from 'vitest';
import { mergeIntervals, freeSlots, canBook, Interval } from './schedule';

describe('mergeIntervals', () => {
  test('empty', () => expect(mergeIntervals([])).toStrictEqual([]));
  test('single', () => expect(mergeIntervals([[1, 2]])).toStrictEqual([[1, 2]]));
  test('overlap, touching, unsorted', () => {
    expect(mergeIntervals([[9, 12], [1, 3], [2, 5], [5, 6], [10, 11]])).toStrictEqual([[1, 6], [9, 12]]);
  });
  test('contained', () => expect(mergeIntervals([[1, 10], [2, 3]])).toStrictEqual([[1, 10]]));
  test('disjoint stay separate', () => expect(mergeIntervals([[5, 6], [1, 2]])).toStrictEqual([[1, 2], [5, 6]]));
  test('does not mutate input', () => {
    const input: Interval[] = [[5, 8], [1, 6]];
    mergeIntervals(input);
    expect(input).toStrictEqual([[5, 8], [1, 6]]);
  });
});

describe('freeSlots', () => {
  test('no bookings', () => expect(freeSlots([], 480, 1020)).toStrictEqual([[480, 1020]]));
  test('example', () => {
    expect(freeSlots([[600, 660], [540, 570], [630, 720]], 480, 1020))
      .toStrictEqual([[480, 540], [570, 600], [720, 1020]]);
  });
  test('booking starts before opening', () => expect(freeSlots([[400, 500]], 480, 1020)).toStrictEqual([[500, 1020]]));
  test('booking ends after closing', () => expect(freeSlots([[900, 1100]], 480, 1020)).toStrictEqual([[480, 900]]));
  test('fully booked', () => expect(freeSlots([[0, 2000]], 480, 1020)).toStrictEqual([]));
  test('bookings outside window ignored', () => {
    expect(freeSlots([[0, 100], [2000, 2100]], 480, 1020)).toStrictEqual([[480, 1020]]);
  });
  test('back-to-back bookings leave no empty slot', () => {
    expect(freeSlots([[480, 600], [600, 1020]], 480, 1020)).toStrictEqual([]);
  });
});

describe('canBook', () => {
  const booked: Interval[] = [[540, 600], [660, 720]];
  test('fits in gap exactly', () => expect(canBook(booked, 600, 660)).toStrictEqual(true));
  test('overlaps first', () => expect(canBook(booked, 590, 610)).toStrictEqual(false));
  test('overlaps second', () => expect(canBook(booked, 700, 800)).toStrictEqual(false));
  test('after all', () => expect(canBook(booked, 720, 780)).toStrictEqual(true));
  test('before all', () => expect(canBook(booked, 500, 540)).toStrictEqual(true));
  test('swallows a booking', () => expect(canBook(booked, 500, 800)).toStrictEqual(false));
  test('no bookings', () => expect(canBook([], 0, 10)).toStrictEqual(true));
});
