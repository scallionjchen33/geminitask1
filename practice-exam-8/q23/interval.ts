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
// TODO: complete me!
return false;
}

/**
 * Finds every pair of bookings in the SAME room whose times overlap. Each pair is
 * [idOfEarlierInList, idOfLaterInList], and pairs are returned ordered by the position of
 * the first booking, then the position of the second.
 */
export function findConflicts(bookings: Booking[]): [string, string][] {
// TODO: complete me!
return [];
}

/**
 * Returns the free time in `room` between dayStart and dayEnd, as intervals in time order.
 * Bookings in other rooms are ignored. Bookings in the room may overlap each other, may be
 * given in any order and may start before dayStart or end after dayEnd.
 * Never return an empty (zero-length) interval.
 */
export function freeSlots(bookings: Booking[], room: string, dayStart: number, dayEnd: number): Interval[] {
// TODO: complete me!
return [];
}
