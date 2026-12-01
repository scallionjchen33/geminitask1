///////////////////////////////////////////////////////////////////////////////
// Functions (do NOT use the built-in Date object)
///////////////////////////////////////////////////////////////////////////////

/**
 * A year is a leap year if it is divisible by 4, except years divisible by 100 are not,
 * unless they are also divisible by 400. (2024 and 2000 are leap years; 2023 and 1900 are not.)
 */
export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/**
 * The number of days in a month (month 1 = January ... 12 = December) of the given year.
 * Throws Error('Invalid month') unless month is a whole number from 1 to 12.
 */
export function daysInMonth(year: number, month: number): number {
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error('Invalid month');
  }
  if (month === 2) {
    return isLeapYear(year) ? 29 : 28;
  }
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

/**
 * Which day of the year a date is, for a date written 'YYYY-MM-DD' (1 January is day 1).
 *   dayOfYear('2026-01-01') => 1      dayOfYear('2028-03-01') => 61
 * Throws Error('Invalid date') if the text isn't exactly 4 digits, '-', 2 digits, '-', 2 digits,
 * or if the month or day doesn't exist (e.g. '2026-02-29', '2026-13-01', '2026-04-31', '2026-05-00').
 */
export function dayOfYear(date: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error('Invalid date');
  }
  const [year, month, day] = date.split('-').map(Number) as [number, number, number];
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
    throw new Error('Invalid date');
  }

  let total = day;
  for (let m = 1; m < month; m++) {
    total += daysInMonth(year, m);
  }
  return total;
}

/**
 * The number of days from `from` to `to` (both 'YYYY-MM-DD'): positive if `to` is later, negative
 * if it is earlier and 0 if they are the same day.
 *   daysBetween('2026-12-25', '2027-01-01') => 7
 * Throws Error('Invalid date') for an invalid date (see dayOfYear). Dates can be in different years.
 */
export function daysBetween(from: string, to: string): number {
  const toDays = (date: string): number => {
    const dayInYear = dayOfYear(date);
    const year = Number(date.slice(0, 4));
    let total = dayInYear;
    for (let y = 1; y < year; y++) {
      total += isLeapYear(y) ? 366 : 365;
    }
    return total;
  };
  const fromDays = toDays(from);
  return toDays(to) - fromDays;
}
