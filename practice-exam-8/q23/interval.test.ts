import { describe, test, expect } from 'vitest';
import { overlaps, findConflicts, freeSlots } from './interval';
import { Booking } from './util';

const bk = (id: string, room: string, start: number, end: number): Booking => ({ id, room, start, end });

describe('overlaps', () => {
  test.each([
    [{ start: 60, end: 120 }, { start: 90, end: 150 }, true],
    [{ start: 90, end: 150 }, { start: 60, end: 120 }, true],
    [{ start: 60, end: 180 }, { start: 90, end: 120 }, true],
    [{ start: 60, end: 120 }, { start: 60, end: 120 }, true],
    [{ start: 60, end: 120 }, { start: 120, end: 180 }, false],
    [{ start: 120, end: 180 }, { start: 60, end: 120 }, false],
    [{ start: 60, end: 90 }, { start: 100, end: 130 }, false],
  ])('%j vs %j => %s', (a, b, expected) => {
    expect(overlaps(a, b)).toBe(expected);
  });

  test('zero-length or backwards intervals throw', () => {
    expect(() => overlaps({ start: 60, end: 60 }, { start: 0, end: 10 })).toThrow('Invalid interval');
    expect(() => overlaps({ start: 0, end: 10 }, { start: 90, end: 30 })).toThrow('Invalid interval');
  });
});

describe('findConflicts', () => {
  test('no bookings', () => {
    expect(findConflicts([])).toStrictEqual([]);
  });

  test('same room overlapping', () => {
    expect(findConflicts([bk('a', 'R1', 60, 120), bk('b', 'R1', 90, 150)])).toStrictEqual([['a', 'b']]);
  });

  test('touching bookings are not conflicts', () => {
    expect(findConflicts([bk('a', 'R1', 60, 120), bk('b', 'R1', 120, 150)])).toStrictEqual([]);
  });

  test('different rooms are not conflicts', () => {
    expect(findConflicts([bk('a', 'R1', 60, 120), bk('b', 'R2', 60, 120)])).toStrictEqual([]);
  });

  test('pairs are ordered by list position', () => {
    const list = [bk('x', 'R1', 100, 200), bk('y', 'R2', 0, 50), bk('z', 'R1', 150, 250), bk('w', 'R1', 0, 160)];
    expect(findConflicts(list)).toStrictEqual([['x', 'z'], ['x', 'w'], ['z', 'w']]);
  });
});

describe('freeSlots', () => {
  test('empty room is free all day', () => {
    expect(freeSlots([], 'R1', 540, 1020)).toStrictEqual([{ start: 540, end: 1020 }]);
  });

  test('gaps between bookings, in time order', () => {
    const list = [bk('b', 'R1', 720, 780), bk('a', 'R1', 600, 660)];
    expect(freeSlots(list, 'R1', 540, 1020)).toStrictEqual([
      { start: 540, end: 600 },
      { start: 660, end: 720 },
      { start: 780, end: 1020 },
    ]);
  });

  test('other rooms are ignored', () => {
    expect(freeSlots([bk('a', 'R2', 600, 700)], 'R1', 540, 1020)).toStrictEqual([{ start: 540, end: 1020 }]);
  });

  test('back-to-back bookings leave no zero-length gaps', () => {
    const list = [bk('a', 'R1', 540, 600), bk('b', 'R1', 600, 660)];
    expect(freeSlots(list, 'R1', 540, 720)).toStrictEqual([{ start: 660, end: 720 }]);
  });

  test('overlapping bookings are merged', () => {
    const list = [bk('a', 'R1', 600, 800), bk('b', 'R1', 650, 700), bk('c', 'R1', 780, 840)];
    expect(freeSlots(list, 'R1', 540, 1020)).toStrictEqual([
      { start: 540, end: 600 },
      { start: 840, end: 1020 },
    ]);
  });

  test('bookings sticking out of the day are clipped', () => {
    const list = [bk('a', 'R1', 480, 600), bk('b', 'R1', 960, 1100)];
    expect(freeSlots(list, 'R1', 540, 1020)).toStrictEqual([{ start: 600, end: 960 }]);
  });

  test('fully booked day', () => {
    expect(freeSlots([bk('a', 'R1', 500, 1100)], 'R1', 540, 1020)).toStrictEqual([]);
  });

  test('booking entirely after the day does not create a bogus gap', () => {
    expect(freeSlots([bk('a', 'R1', 1100, 1200)], 'R1', 540, 1020)).toStrictEqual([{ start: 540, end: 1020 }]);
  });

  test('does not modify the input order', () => {
    const list = [bk('b', 'R1', 720, 780), bk('a', 'R1', 600, 660)];
    freeSlots(list, 'R1', 540, 1020);
    expect(list.map(b => b.id)).toStrictEqual(['b', 'a']);
  });
});
