/**
 * Turns a number of seconds into readable text.
 *   formatDuration(3725)        => '1h 2m 5s'
 *   formatDuration(3600)        => '1h'
 *   formatDuration(3725, true)  => '1 hour 2 minutes 5 seconds'
 * Zero-valued parts are left out, and 0 seconds is '0s' (or '0 seconds' when long).
 * Throws an Error('Invalid number of seconds') unless `seconds` is a whole number that is 0 or more.
 */
export function formatDuration(seconds: number, long = false): string {
  if (!Number.isInteger(seconds) || seconds < 0) {
    throw new Error('Invalid number of seconds');
  }

  const part = (n: number, short: string, word: string): string => {
    if (long) {
      return `${n} ${word}${n === 1 ? '' : 's'}`;
    }
    return `${n}${short}`;
  };

  if (seconds === 0) {
    return part(0, 's', 'second');
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  const parts: string[] = [];
  if (hours > 0) {
    parts.push(part(hours, 'h', 'hour'));
  }
  if (minutes > 0) {
    parts.push(part(minutes, 'm', 'minute'));
  }
  if (secs > 0) {
    parts.push(part(secs, 's', 'second'));
  }
  return parts.join(' ');
}
