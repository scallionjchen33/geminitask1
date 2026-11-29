/**
 * Calculates the late fee for a returned book.
 * @param {number} daysLate - number of days the book is overdue
 * @param {boolean} isMember - whether the borrower is a library member
 * @returns {number} the fee in dollars
 */
export function lateFee(daysLate: number, isMember: boolean): number {
  const rate = isMember ? 0.5 : 1;
  return Math.max(0, daysLate) * rate;
}

type Book = {
  title: string, author: string, year: number
}
/**
 * Returns the titles of all books written by the given author.
 * @param {{ title: string, author: string, year: number }[]} books - the catalogue
 * @param {string} author - the author's name
 * @returns {string[]} the matching titles
 */
export function titlesBy(books: Book[] , author: string): string[] {
  return books.filter((b) => b.author === author).map((b) => b.title);
}

/**
 * Checks whether an ISBN is 13 digits long.
 * @param {string} isbn - the ISBN to check
 * @returns {boolean} true if valid
 */
export function isValidIsbn(isbn: string): boolean {
  return /^[0-9]{13}$/.test(isbn);
}

/**
 * Finds the oldest book, or null if the catalogue is empty.
 * @param {{ title: string, author: string, year: number }[]} books - the catalogue
 * @returns {{ title: string, author: string, year: number } | null} the oldest book
 */
export function oldestBook(books: Book[]): Book | null {
  let oldest = null;
  for (const b of books) {
    if (oldest === null || b.year < oldest.year) {
      oldest = b;
    }
  }
  return oldest;
}
