export interface DueDate {
  year: number;
  month: number;
  day: number;
}

export interface Loan {
  isbn: string;
  memberId: string;
  due: DueDate;
}

/**
 * Returns true if the string is a valid ISBN-10.
 * - Hyphens are ignored (remove them before checking).
 * - What remains must be exactly 10 characters: nine digits, then a final
 *   character that is a digit or the letter 'X' (X has the value 10).
 * - Check: multiply the characters by 10, 9, 8, ..., 1 (left to right) and add
 *   the results. The ISBN is valid if the total is divisible by 11.
 *
 * isValidIsbn10('0306406152')    -> true
 * isValidIsbn10('0-306-40615-2') -> true
 * isValidIsbn10('080442957X')    -> true
 * isValidIsbn10('0306406153')    -> false (check fails)
 * isValidIsbn10('03064061X2')    -> false (X only allowed last)
 */
export function isValidIsbn10(isbn: string): boolean {
// TODO: complete me!
return false;
}

/**
 * Parses one loan record of the form  isbn,memberId,YYYY-MM-DD
 * Whitespace around each field is ignored.
 *
 * The returned isbn has its hyphens removed.
 * Throws an Error (with exactly these messages) checking IN THIS ORDER:
 *   'Expected 3 fields'   - the line does not split into exactly 3 comma-separated fields
 *   'Invalid ISBN'        - isbn fails isValidIsbn10
 *   'Invalid member ID'   - memberId is not the letter M followed by exactly 4 digits
 *   'Invalid date'        - not written as 4-2-2 digits, or not a real calendar date
 *                           (remember leap years: 2024-02-29 is real, 2023-02-29 is not)
 *
 * parseLoan('0306406152,M0042,2025-03-31')
 *   -> { isbn: '0306406152', memberId: 'M0042', due: { year: 2025, month: 3, day: 31 } }
 */
export function parseLoan(line: string): Loan {
// TODO: complete me!
throw new Error('TODO');
}

/**
 * Parses a block of text containing one loan record per line.
 * - Blank lines (empty or only whitespace) and lines whose first non-space
 *   character is '#' are skipped.
 * - Every other line is parsed with parseLoan. If it is valid, add it to `loans`.
 *   If parseLoan throws, add the string  `Line ${n}: ${message}`  to `errors`,
 *   where n is the 1-based line number in the ORIGINAL text (counting blank and
 *   comment lines).
 * - A valid line with the same isbn AND memberId as an earlier valid line is not
 *   added; instead add the error  `Line ${n}: Duplicate loan`.
 * Results are in the order the lines appear.
 */
export function parseLoans(text: string): { loans: Loan[]; errors: string[] } {
// TODO: complete me!
return { loans: [], errors: [] };
}
