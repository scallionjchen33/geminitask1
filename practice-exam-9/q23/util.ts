///////////////////////////////////////////////////////////////////////////////
// Interfaces and Constants
///////////////////////////////////////////////////////////////////////////////

export type Level = 'INFO' | 'WARN' | 'ERROR';

export interface LogEntry {
  date: string;
  time: string;
  level: Level;
  method: string;
  path: string;
  status: number;
  ms: number;
}

// A valid log line looks like:  2026-03-01T10:15:30 INFO GET /users 200 35ms
// Capture groups: 1 = date, 2 = time, 3 = level, 4 = method, 5 = path, 6 = status, 7 = milliseconds
export const logRegex = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}:\d{2}) (INFO|WARN|ERROR) (GET|POST|PUT|DELETE) (\/\S*) (\d{3}) (\d+)ms$/;
