///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export interface Book {
  bookId: number;
  title: string;
  copies: number;
}

export interface Loan {
  loanId: number;
  memberId: number;
  bookId: number;
  dueDate: string; // YYYY-MM-DD
  returned: boolean;
}

export interface ErrorObject {
  error: string;
  message: string;
}

export interface LoanSummary {
  loanId: number;
  bookId: number;
  title: string;
  dueDate: string;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data and helpers (done for you)
///////////////////////////////////////////////////////////////////////////////

let books: Book[] = [];
let loans: Loan[] = [];
let nextBookId = 1;
let nextLoanId = 1;

// A book is lent for this many days, and a member can have at most this many active loans
const LOAN_DAYS = 14;
const MAX_LOANS = 3;

const err = (error: string, message: string): ErrorObject => ({ error, message });

const isValidMemberId = (memberId: number): boolean => Number.isInteger(memberId) && memberId > 0;

// Is this a real calendar date written as YYYY-MM-DD? (e.g. '2026-02-30' is not)
const isValidDate = (date: unknown): boolean => {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return false;
  }
  const d = new Date(date + 'T00:00:00Z');
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === date;
};

// '2026-03-01' + 14 days => '2026-03-15'
const addDays = (date: string, days: number): string => {
  const d = new Date(date + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

// A loan is active until the book is returned
const activeLoans = (): Loan[] => loans.filter(l => !l.returned);

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

export function clear(): Record<string, never> {
  books = [];
  loans = [];
  nextBookId = 1;
  nextLoanId = 1;
  return {};
}

/**
 * Adds a book. Errors: INVALID_TITLE (not a string, or empty), INVALID_COPIES (not a whole number of 1 or more)
 */
export function addBook(title: string, copies: number): { bookId: number } | ErrorObject {
// TODO: complete me!
return { bookId: -1 };
}

/**
 * Lends a book to a member on the given date (YYYY-MM-DD). The loan is due LOAN_DAYS days later.
 * Errors (in this order): INVALID_MEMBER, INVALID_DATE, BOOK_NOT_FOUND, ALREADY_BORROWED (this member
 * has an active loan of this book), LOAN_LIMIT (this member already has MAX_LOANS active loans),
 * NO_COPIES (every copy of the book is on loan to someone)
 */
export function borrow(memberId: number, bookId: number, date: string): { loanId: number, dueDate: string } | ErrorObject {
// TODO: complete me!
return { loanId: -1, dueDate: '' };
}

/**
 * Returns a book. Errors (in this order): LOAN_NOT_FOUND, ALREADY_RETURNED
 */
export function returnLoan(loanId: number): Record<string, never> | ErrorObject {
// TODO: complete me!
return {};
}

/**
 * Lists a member's ACTIVE loans in loanId order. If `overdue` is true, only loans whose dueDate is
 * before `today` (YYYY-MM-DD) are listed. (A loan due today is not overdue.)
 * Errors (in this order): INVALID_MEMBER, INVALID_DATE (only when overdue is true and `today` is
 * missing or not a real date)
 */
export function memberLoans(memberId: number, overdue: boolean, today?: string): { loans: LoanSummary[] } | ErrorObject {
// TODO: complete me!
return { loans: [] };
}
