import { test, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { app } from './server';
import type { Server } from 'http';
let server: Server; let url = '';
beforeAll(async () => { await new Promise<void>((r) => { server = app.listen(0, () => { url = `http://localhost:${(server.address() as any).port}`; r(); }); }); });
afterAll(() => server.close());
const req = async (method: string, path: string, body?: object, headers: Record<string, string> = {}) => {
  const res = await fetch(url + path, { method, headers: { 'Content-Type': 'application/json', ...headers }, body: body ? JSON.stringify(body) : undefined });
  return { status: res.status, body: await res.json() };
};
beforeEach(async () => { await req('DELETE', '/clear'); });
test('add/list/search/borrow/delete', async () => {
  expect(await req('POST', '/book/add', { title: 'Dune', author: 'Frank Herbert', year: 1965 })).toStrictEqual({ status: 200, body: { bookId: 1 } });
  expect((await req('POST', '/book/add', { title: '', author: 'A', year: 2000 })).body.error).toBe('INVALID_TITLE');
  expect((await req('POST', '/book/add', { title: 'X', author: 'A', year: 3000 })).body.error).toBe('INVALID_YEAR');
  expect((await req('POST', '/book/add', { title: 'Dune', author: 'Frank Herbert', year: 1965 })).body.error).toBe('DUPLICATE_BOOK');
  await req('POST', '/book/add', { title: 'Emma', author: 'Jane Austen', year: 1815 });
  expect((await req('GET', '/book/list')).body.books.map((b: any) => b.bookId)).toStrictEqual([1, 2]);
  expect((await req('GET', '/book/search?author=jane%20austen')).body.books.length).toBe(1);
  expect((await req('GET', '/book/search?available=maybe')).status).toBe(400);
  expect((await req('PUT', '/book/1/borrow', {}, { role: 'guest' })).status).toBe(403);
  expect((await req('PUT', '/book/9/borrow', {}, { role: 'member' })).body.error).toBe('INVALID_BOOK_ID');
  expect((await req('PUT', '/book/1/borrow', {}, { role: 'member' })).status).toBe(200);
  expect((await req('PUT', '/book/1/borrow', {}, { role: 'member' })).body.error).toBe('ALREADY_BORROWED');
  expect((await req('GET', '/book/search?available=false')).body.books.map((b: any) => b.title)).toStrictEqual(['Dune']);
  expect((await req('DELETE', '/book/1', undefined, { role: 'member' })).status).toBe(403);
  expect((await req('DELETE', '/book/1', undefined, { role: 'librarian' })).status).toBe(200);
  expect((await req('GET', '/book/list')).body.books.length).toBe(1);
});
