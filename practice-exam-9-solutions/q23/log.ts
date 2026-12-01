import { LogEntry, Level, logRegex } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Turns one log line into a LogEntry (`status` and `ms` become numbers).
 * Throws an Error with the EXACT message `Invalid log line: '<line>'` if the line does not match `logRegex`.
 */
export function parseLogLine(line: string): LogEntry {
  const match = logRegex.exec(line);
  if (match === null) {
    throw new Error(`Invalid log line: '${line}'`);
  }
  return {
    date: match[1]!,
    time: match[2]!,
    level: match[3] as Level,
    method: match[4]!,
    path: match[5]!,
    status: Number(match[6]),
    ms: Number(match[7]),
  };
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
  const byLevel: Record<Level, number> = { INFO: 0, WARN: 0, ERROR: 0 };
  const invalid: string[] = [];
  let valid = 0;
  let serverErrors = 0;

  for (const line of lines) {
    try {
      const entry = parseLogLine(line);
      byLevel[entry.level] += 1;
      valid += 1;
      if (entry.status >= 500) {
        serverErrors += 1;
      }
    } catch {
      invalid.push(line);
    }
  }

  const errorRate = valid === 0 ? 0 : Math.round((serverErrors / valid) * 100) / 100;
  return { byLevel, invalid, errorRate };
}

/**
 * The `n` slowest valid requests as { path, ms }, slowest first. Invalid lines are ignored.
 * Requests with the same `ms` stay in the order they appeared in `lines`.
 * If there are fewer than n valid requests, return all of them.
 */
export function slowest(lines: string[], n: number): { path: string, ms: number }[] {
  const entries: LogEntry[] = [];
  for (const line of lines) {
    try {
      entries.push(parseLogLine(line));
    } catch {
      // ignore invalid lines
    }
  }
  return entries
    .sort((a, b) => b.ms - a.ms)
    .slice(0, n)
    .map(e => ({ path: e.path, ms: e.ms }));
}
