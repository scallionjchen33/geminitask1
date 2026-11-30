import { Interval, Booking } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Do two intervals share any time? Intervals that only touch (one ends exactly when the
 * other starts) do NOT overlap. Throws an Error('Invalid interval') if either interval
 * does not have start < end.
 */
export function overlaps(a: Interval, b: Interval): boolean {
  if (a.start >= a.end || b.start >= b.end) {
    throw new Error('Invalid interval');
  }
  return a.start < b.end && b.start < a.end;
}

/**
 * Finds every pair of bookings in the SAME room whose times overlap. Each pair is
 * [idOfEarlierInList, idOfLaterInList], and pairs are returned ordered by the position of
 * the first booking, then the position of the second.
 */
export function findConflicts(bookings: Booking[]): [string, string][] {
  const conflicts: [string, string][] = [];
  for (let i = 0; i < bookings.length; i++) {
    for (let j = i + 1; j < bookings.length; j++) {
      const a = bookings[i]!;
      const b = bookings[j]!;
      if (a.room === b.room && overlaps(a, b)) {
        conflicts.push([a.id, b.id]);
      }
    }
  }
  return conflicts;
}

/**
 * Returns the free time in `room` between dayStart and dayEnd, as intervals in time order.
 * Bookings in other rooms are ignored. Bookings in the room may overlap each other, may be
 * given in any order and may start before dayStart or end after dayEnd.
 * Never return an empty (zero-length) interval.
 */
export function freeSlots(bookings: Booking[], room: string, dayStart: number, dayEnd: number): Interval[] {
  const inRoom = bookings
    .filter(b => b.room === room)
    .sort((a, b) => a.start - b.start);

  const free: Interval[] = [];
  let cursor = dayStart;
  for (const b of inRoom) {
    const gapEnd = Math.min(b.start, dayEnd);
    if (gapEnd > cursor) {
      free.push({ start: cursor, end: gapEnd });
    }
    cursor = Math.max(cursor, b.end);
  }
  if (cursor < dayEnd) {
    free.push({ start: cursor, end: dayEnd });
  }
  return free;
}
