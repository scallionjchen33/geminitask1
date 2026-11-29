import { CalendarEvent, Visibility } from './interface.ts';

const DEFAULT_LENGTH = 60;

/**
 * Work out when an event finishes (in minutes since midnight).
 * If an end time is given it is used, otherwise the event lasts DEFAULT_LENGTH minutes.
 * @param {number} start - Start time in minutes since midnight
 * @param {number} [end] - Optional end time in minutes since midnight
 * @returns {number} - The finish time in minutes since midnight
 */
export function finishTime(start: number, end?: number): number {
  return end ?? start + DEFAULT_LENGTH;
}

/**
 * Describe who can see an event.
 * @param {'private' | 'public'} visibility - The visibility of the event
 * @returns {string} - A short description
 */
export function describeVisibility(visibility: Visibility): string {
  if (visibility === 'private') {
    return 'Only invited guests can see this event';
  }
  return 'Everyone can see this event';
}

/**
 * Find the event with the longest duration. The first one wins a tie.
 * @param {CalendarEvent[]} events - Array of { title: string, start: number, end?: number }
 * @returns {CalendarEvent | undefined} - The longest event, or undefined if there are none.
 */
export function longestEvent(events: CalendarEvent[]): CalendarEvent | undefined {
  let longest: CalendarEvent | undefined;
  for (const e of events) {
    const length = finishTime(e.start, e.end) - e.start;
    if (longest === undefined || length > finishTime(longest.start, longest.end) - longest.start) {
      longest = e;
    }
  }
  return longest;
}

/**
 * List the titles of every event that starts at or after a given time.
 * @param {CalendarEvent[]} events - Array of { title: string, start: number, end?: number }
 * @param {number} time - Time in minutes since midnight
 * @returns {string[]} - The matching titles, in the original order.
 */
export function titlesFrom(events: CalendarEvent[], time: number): string[] {
  return events.filter(e => e.start >= time).map(e => e.title);
}
