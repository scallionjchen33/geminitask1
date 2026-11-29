// Starter code - you may change anything in this file.

export interface Book {
  bookId: number;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

export interface ErrorMsg {
  error: string;
  message: string;
}

let books: Book[] = [];
let nextId = 1;

export function clear(): Record<string, never> {
  books = [];
  nextId = 1;
  return {};
}

// TODO: add functions for the other routes

export function bookAdd(title: string, author: string, year: number): { bookId: number} | ErrorMsg  {
  if (title.length === 0 || title.length > 50) {
    return {error: 'INVALID_TITLE', message:'title is empty or longer than 50 characters'};
  }
  if (!Number.isInteger(year) || year < 1450 || year > 2026) {
    return {error: 'INVALID_YEAR', message:'year is not an integer, or is before 1450 or after the current year'};
  }
  if (books.find((book) => book.author === author || book.title === title)) {
    return {error: 'DUPLICATE_BOOK', message:'a book with the same title and author exists'};
  }
  books.push({bookId: nextId, title, author, year, available: true})
  nextId ++;
  return {"bookId": nextId - 1};
}

e