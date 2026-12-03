export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export interface Book {
  id: number;
  title: string;
  author: string;
  copies: number;
  borrowedBy: string[]; // memberIds currently holding a copy
}

export interface BookSummary {
  bookId: number;
  title: string;
  author: string;
  available: number;
}

let books: Book[] = [];
let nextId = 1;

function findBook(bookId: number): Book {
  const book = books.find(b => b.id === bookId);
  if (book === undefined) {
    throw new ApiError(404, 'Book not found');
  }
  return book;
}

function summarise(b: Book): BookSummary {
  return { bookId: b.id, title: b.title, author: b.author, available: b.copies - b.borrowedBy.length };
}

// ------------------------------------------------------------------
// PROVIDED (do not change)
// ------------------------------------------------------------------

export function clear(): Record<string, never> {
  books = [];
  nextId = 1;
  return {};
}

export function addBook(title: string, author: string, copies: number): { bookId: number } {
  if (typeof title !== 'string' || title.trim() === '') {
    throw new ApiError(400, 'Title is required');
  }
  if (typeof author !== 'string' || author.trim() === '') {
    throw new ApiError(400, 'Author is required');
  }
  if (!Number.isInteger(copies) || copies < 1) {
    throw new ApiError(400, 'Copies must be a positive integer');
  }
  const book: Book = { id: nextId++, title, author, copies, borrowedBy: [] };
  books.push(book);
  return { bookId: book.id };
}

export function getBook(bookId: number): BookSummary {
  return summarise(findBook(bookId));
}

// ------------------------------------------------------------------
// PART A - implement the three functions below (6 marks)
// ------------------------------------------------------------------

/**
 * Lists books, one page at a time.
 * - page must be an integer >= 1 and limit an integer from 1 to 50 (inclusive),
 *   otherwise throw ApiError 400.
 * - If search is given, keep only books whose title OR author contains it
 *   (case-insensitive).
 * - Books are ordered by title, alphabetically, ignoring case.
 * - Page 1 holds the first `limit` books, page 2 the next `limit`, and so on.
 *   A page past the end is valid and has an empty books array.
 * - total is the number of matching books (across all pages);
 *   pages is the number of pages needed, but never less than 1.
 */
export function listBooks(
  search: string | undefined, page: number, limit: number
): { books: BookSummary[]; total: number; page: number; pages: number } {
  if (!Number.isInteger(page) || page < 1) {
    throw new ApiError(400, 'Invalid page');
  }
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) {
    throw new ApiError(400, 'Invalid limit');
  }
  let matches = books;
  if (search !== undefined) {
    const term = search.toLowerCase();
    matches = books.filter(b =>
      b.title.toLowerCase().includes(term) || b.author.toLowerCase().includes(term));
  }
  const sorted = [...matches].sort((a, b) =>
    a.title.toLowerCase().localeCompare(b.title.toLowerCase()));
  const start = (page - 1) * limit;
  return {
    books: sorted.slice(start, start + limit).map(summarise),
    total: sorted.length,
    page,
    pages: Math.max(1, Math.ceil(sorted.length / limit)),
  };
}

/**
 * Member `memberId` borrows one copy of the book.
 * Errors, checked in this order:
 *   400 - memberId is not a non-empty string
 *   404 - no such book
 *   409 - this member already holds a copy of this book
 *   409 - no copies are available
 */
export function borrowBook(bookId: number, memberId: string): Record<string, never> {
  if (typeof memberId !== 'string' || memberId.trim() === '') {
    throw new ApiError(400, 'memberId is required');
  }
  const book = findBook(bookId);
  if (book.borrowedBy.includes(memberId)) {
    throw new ApiError(409, 'Already borrowed by this member');
  }
  if (book.borrowedBy.length >= book.copies) {
    throw new ApiError(409, 'No copies available');
  }
  book.borrowedBy.push(memberId);
  return {};
}

/**
 * Member `memberId` returns their copy of the book.
 * Errors, checked in this order:
 *   400 - memberId is not a non-empty string
 *   404 - no such book
 *   409 - this member does not currently hold a copy of this book
 */
export function returnBook(bookId: number, memberId: string): Record<string, never> {
  if (typeof memberId !== 'string' || memberId.trim() === '') {
    throw new ApiError(400, 'memberId is required');
  }
  const book = findBook(bookId);
  if (!book.borrowedBy.includes(memberId)) {
    throw new ApiError(409, 'Not borrowed by this member');
  }
  book.borrowedBy = book.borrowedBy.filter(m => m !== memberId);
  return {};
}
