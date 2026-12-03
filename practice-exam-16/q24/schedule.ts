/**
 * Times are whole minutes since midnight (e.g. 9:30am = 570).
 * An interval [start, end] means "from start up to end" with start < end.
 */
export type Interval = [number, number];

/**
 * Merges overlapping or touching intervals and returns them sorted by start.
 * Intervals that touch (one ends exactly when the next starts) ARE merged.
 * The input array must not be modified, and may be in any order.
 *
 * mergeIntervals([[9, 12], [1, 3], [2, 5], [5, 6], [10, 11]]) -> [[1, 6], [9, 12]]
 * mergeIntervals([]) -> []
 */
export function mergeIntervals(intervals: Interval[]): Interval[] {
// TODO: complete me!
return [];
}

/**
 * Given the booked intervals for a room and its opening hours [open, close],
 * returns the free intervals inside the opening hours, sorted by start.
 * - Bookings may overlap each other, be unsorted, or lie partly or wholly
 *   outside the opening hours (ignore the parts outside).
 * - Do not return empty (zero-length) intervals.
 * - Reuse mergeIntervals.
 *
 * freeSlots([[600, 660], [540, 570], [630, 720]], 480, 1020)
 *   -> [[480, 540], [570, 600], [720, 1020]]
 * freeSlots([[400, 500]], 480, 1020) -> [[500, 1020]]
 * freeSlots([[0, 2000]], 480, 1020) -> []
 */
export function freeSlots(booked: Interval[], open: number, close: number): Interval[] {
// TODO: complete me!
return [];
}

/**
 * Returns true if a new booking [start, end] can be made, i.e. it does not
 * overlap any existing booking. Touching is allowed: a booking ending at 600
 * does not clash with a new one starting at 600.
 *
 * canBook([[540, 600], [660, 720]], 600, 660) -> true
 * canBook([[540, 600], [660, 720]], 590, 610) -> false
 */
export function canBook(booked: Interval[], start: number, end: number): boolean {
// TODO: complete me!
return false;
}
