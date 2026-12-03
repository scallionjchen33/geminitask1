import { describe, test, expect, beforeEach } from 'vitest';

const URL = 'http://localhost:49176';

async function req(method: string, path: string, body?: object) {
  const res = await fetch(URL + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  return { status: res.status, body: await res.json() };
}

let hobbit: number;
let dune: number;
let emma: number;

beforeEach(async () => {
  await req('DELETE', '/clear');
  hobbit = (await req('POST', '/books', { title: 'The Hobbit', author: 'Tolkien', copies: 2 })).body.bookId;
  dune = (await req('POST', '/books', { title: 'dune', author: 'Herbert', copies: 1 })).body.bookId;
  emma = (await req('POST', '/books', { title: 'Emma', author: 'Austen', copies: 3 })).body.bookId;
});

describe('provided routes', () => {
  test('get book', async () => {
    expect(await req('GET', `/books/${hobbit}`)).toStrictEqual({
      status: 200, body: { bookId: hobbit, title: 'The Hobbit', author: 'Tolkien', available: 2 },
    });
  });
  test('get unknown book', async () => {
    expect((await req('GET', '/books/999')).status).toStrictEqual(404);
  });
  test('add invalid', async () => {
    expect((await req('POST', '/books', { title: '', author: 'A', copies: 1 })).status).toStrictEqual(400);
    expect((await req('POST', '/books', { title: 'T', author: 'A', copies: 0 })).status).toStrictEqual(400);
  });
});

describe('GET /books', () => {
  const summary = (id: number, title: string, author: string, available: number) =>
    ({ bookId: id, title, author, available });

  test('defaults: sorted by title ignoring case', async () => {
    expect(await req('GET', '/books')).toStrictEqual({
      status: 200,
      body: {
        books: [summary(dune, 'dune', 'Herbert', 1), summary(emma, 'Emma', 'Austen', 3),
          summary(hobbit, 'The Hobbit', 'Tolkien', 2)],
        total: 3, page: 1, pages: 1,
      },
    });
  });
  test('pagination', async () => {
    const p2 = await req('GET', '/books?limit=2&page=2');
    expect(p2.status).toStrictEqual(200);
    expect(p2.body).toStrictEqual({
      books: [summary(hobbit, 'The Hobbit', 'Tolkien', 2)], total: 3, page: 2, pages: 2,
    });
    const p3 = await req('GET', '/books?limit=2&page=3');
    expect(p3.body).toStrictEqual({ books: [], total: 3, page: 3, pages: 2 });
  });
  test('search title or author, case-insensitive', async () => {
    expect((await req('GET', '/books?search=AUST')).body.books).toStrictEqual([summary(emma, 'Emma', 'Austen', 3)]);
    expect((await req('GET', '/books?search=hob')).body.total).toStrictEqual(1);
  });
  test('no matches', async () => {
    expect((await req('GET', '/books?search=zzz')).body).toStrictEqual({ books: [], total: 0, page: 1, pages: 1 });
  });
  test.each(['page=0', 'page=abc', 'limit=0', 'limit=51', 'limit=1.5'])('invalid %s', async q => {
    expect((await req('GET', `/books?${q}`)).status).toStrictEqual(400);
  });
});

describe('borrow and return', () => {
  test('borrow reduces availability, return restores it', async () => {
    expect(await req('POST', `/books/${hobbit}/borrow`, { memberId: 'M1' })).toStrictEqual({ status: 200, body: {} });
    expect((await req('GET', `/books/${hobbit}`)).body.available).toStrictEqual(1);
    expect(await req('POST', `/books/${hobbit}/return`, { memberId: 'M1' })).toStrictEqual({ status: 200, body: {} });
    expect((await req('GET', `/books/${hobbit}`)).body.available).toStrictEqual(2);
  });
  test('same member twice -> 409', async () => {
    await req('POST', `/books/${hobbit}/borrow`, { memberId: 'M1' });
    expect((await req('POST', `/books/${hobbit}/borrow`, { memberId: 'M1' })).status).toStrictEqual(409);
  });
  test('no copies left -> 409', async () => {
    await req('POST', `/books/${dune}/borrow`, { memberId: 'M1' });
    expect((await req('POST', `/books/${dune}/borrow`, { memberId: 'M2' })).status).toStrictEqual(409);
  });
  test('bad memberId -> 400', async () => {
    expect((await req('POST', `/books/${dune}/borrow`, { memberId: '' })).status).toStrictEqual(400);
    expect((await req('POST', `/books/${dune}/borrow`, {})).status).toStrictEqual(400);
    expect((await req('POST', `/books/${dune}/borrow`, { memberId: 7 })).status).toStrictEqual(400);
    expect((await req('POST', `/books/${dune}/return`, {})).status).toStrictEqual(400);
  });
  test('unknown book -> 404', async () => {
    expect((await req('POST', '/books/999/borrow', { memberId: 'M1' })).status).toStrictEqual(404);
    expect((await req('POST', '/books/999/return', { memberId: 'M1' })).status).toStrictEqual(404);
  });
  test('return when not borrowed -> 409', async () => {
    expect((await req('POST', `/books/${emma}/return`, { memberId: 'M1' })).status).toStrictEqual(409);
    await req('POST', `/books/${emma}/borrow`, { memberId: 'M2' });
    expect((await req('POST', `/books/${emma}/return`, { memberId: 'M1' })).status).toStrictEqual(409);
  });
  test('error body has message', async () => {
    const r = await req('POST', '/books/999/borrow', { memberId: 'M1' });
    expect(typeof r.body.error).toStrictEqual('string');
  });
});
