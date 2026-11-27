// Starter code - you may change anything in this file.

export interface Book {
  bookId: number;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

let books: Book[] = [];
let nextId = 1;

export function clear(): Record<string, never> {
  books = [];
  nextId = 1;
  return {};
}

// TODO: add functions for the other routes
