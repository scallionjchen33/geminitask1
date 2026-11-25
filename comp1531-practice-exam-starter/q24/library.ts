export type Genre = 'Fiction' | 'NonFiction' | 'SciFi' | 'History';

export interface Book {
  bookId: number;
  title: string;
  author: string;
  genre: Genre;
  yearPublished: number;
  available: boolean;
}

const books: Book[] = [];

export function bookAdd(title: string, author: string, genre: Genre, yearPublished: number, available: boolean) {
  if (!title || !author) {
    return { error: 'INVALID_INPUT', message: 'Title and author must not be empty.' };
  }
  if (!['Fiction', 'NonFiction', 'SciFi', 'History'].includes(genre)) {
    return { error: 'INVALID_GENRE', message: 'Genre is invalid.' };
  }
  if (yearPublished < 0 || yearPublished > 2026) {
    return { error: 'INVALID_YEAR', message: 'Invalid publication year.' };
  }

  const bookId = books.length + 1;
  const newBook: Book = { bookId, title, author, genre, yearPublished, available };
  books.push(newBook);
  return { bookId };
}

export function bookList() {
  return { books };
}

export function bookSearch(author?: string, genre?: string, available?: boolean) {
  return { books: [] };
}

export function bookRemove(bookId: number) {
  return {};
}

export function clear() {
  books.length = 0;
  return {};
}
