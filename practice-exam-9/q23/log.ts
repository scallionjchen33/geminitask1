import { LogEntry, Level, logRegex } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Turns one log line into a LogEntry (`status` and `ms` become numbers).
 * Throws an Error with the EXACT message `Invalid log line: '<line>'` if the line does not match `logRegex`.
 */
export function parseLogLine(line: string): LogEntry {
// TODO: complete me!
return { date: '', time: '', level: 'INFO', method: '', path: '', status: 0, ms: 0 };
}

/**
 * Summarises a list of log lines. Lines that can't be parsed do NOT stop the summary: they are
 * collected (in order) in `invalid`.
 *  - byLevel: how many valid entries there are at each level (all three keys always present)
 *  - invalid: the lines that could not be parsed
 *  - errorRate: the fraction of valid entries with a status of 500 or more, rounded to 2 decimal
 *    places (0 if there are no valid entries)
 */
export function summarise(lines: string[]): { byLevel: Record<Level, number>, invalid: string[], errorRate: number } {
// TODO: complete me!
return { byLevel: { INFO: 0, WARN: 0, ERROR: 0 }, invalid: [], errorRate: 0 };
}

/**
 * The `n` slowest valid requests as { path, ms }, slowest first. Invalid lines are ignored.
 * Requests with the same `ms` stay in the order they appeared in `lines`.
 * If there are fewer than n valid requests, return all of them.
 */
export function slowest(lines: string[], n: number): { path: string, ms: number }[] {
// TODO: complete me!
return [];
}
