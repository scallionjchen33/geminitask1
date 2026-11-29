import { describe, test, expect, beforeEach } from 'vitest';
import {
  sessionAdd, sessionList, sessionSearch, sessionBook, sessionRemove, clear,
} from './cinema.ts';

const add = (movie = 'Dune', screen = 'A', time = '18:30', seats = 100, price = 20) =>
  sessionAdd(movie, screen, time, seats, price);
const idOf = (r: object) => (r as { sessionId: number }).sessionId;

beforeEach(() => {
  clear();
});

describe('sessionAdd', () => {
  test('success > returns incrementing ids', () => {
    expect(add()).toStrictEqual({ sessionId: 1 });
    expect(add('Dune', 'B')).toStrictEqual({ sessionId: 2 });
  });

  test.each([
    ['empty movie', ['', 'A', '10:00', 10, 10], 'INVALID_MOVIE'],
    ['long movie', ['x'.repeat(51), 'A', '10:00', 10, 10], 'INVALID_MOVIE'],
    ['bad screen', ['Dune', 'D', '10:00', 10, 10], 'INVALID_SCREEN'],
    ['bad time hour', ['Dune', 'A', '24:00', 10, 10], 'INVALID_TIME'],
    ['bad time format', ['Dune', 'A', '9:30', 10, 10], 'INVALID_TIME'],
    ['zero seats', ['Dune', 'A', '10:00', 0, 10], 'INVALID_SEATS'],
    ['too many seats', ['Dune', 'A', '10:00', 201, 10], 'INVALID_SEATS'],
    ['fractional seats', ['Dune', 'A', '10:00', 1.5, 10], 'INVALID_SEATS'],
    ['price too low', ['Dune', 'A', '10:00', 10, 4.99], 'INVALID_PRICE'],
    ['price too high', ['Dune', 'A', '10:00', 10, 50.01], 'INVALID_PRICE'],
  ] as const)('error > %s', (_name, args, code) => {
    expect(sessionAdd(...(args as unknown as Parameters<typeof sessionAdd>)))
      .toStrictEqual({ error: code, message: expect.any(String) });
  });

  test('error > duplicate movie/screen/time', () => {
    add();
    expect(add()).toStrictEqual({ error: 'INVALID_SESSION', message: expect.any(String) });
  });

  test('same movie on another time is fine', () => {
    add();
    expect(add('Dune', 'A', '21:00')).toStrictEqual({ sessionId: 2 });
  });
});

describe('sessionList', () => {
  test('empty initially', () => {
    expect(sessionList()).toStrictEqual({ sessions: [] });
  });

  test('creation order', () => {
    add('Dune');
    add('Barbie', 'B', '12:00', 50, 15);
    expect(sessionList().sessions.map(s => s.movie)).toStrictEqual(['Dune', 'Barbie']);
  });
});

describe('sessionSearch', () => {
  beforeEach(() => {
    add('Dune', 'A', '18:30', 100, 20);
    add('Dune: Part Two', 'B', '20:00', 100, 30);
    add('Barbie', 'A', '12:00', 50, 12);
  });

  test('no filters returns everything', () => {
    expect((sessionSearch() as { sessions: unknown[] }).sessions).toHaveLength(3);
  });

  test('movie is a case-insensitive substring', () => {
    const r = sessionSearch('dUnE') as { sessions: { movie: string }[] };
    expect(r.sessions.map(s => s.movie)).toStrictEqual(['Dune', 'Dune: Part Two']);
  });

  test('screen exact match', () => {
    const r = sessionSearch(undefined, 'A') as { sessions: { movie: string }[] };
    expect(r.sessions.map(s => s.movie)).toStrictEqual(['Dune', 'Barbie']);
  });

  test('maxPrice is inclusive', () => {
    const r = sessionSearch(undefined, undefined, 20) as { sessions: { price: number }[] };
    expect(r.sessions.map(s => s.price)).toStrictEqual([20, 12]);
  });

  test('all filters combine', () => {
    const r = sessionSearch('dune', 'A', 25) as { sessions: { sessionId: number }[] };
    expect(r.sessions.map(s => s.sessionId)).toStrictEqual([1]);
  });

  test('no matches gives empty array', () => {
    expect(sessionSearch('nothing')).toStrictEqual({ sessions: [] });
  });

  test('error > invalid screen', () => {
    expect(sessionSearch(undefined, 'Z')).toStrictEqual({ error: 'INVALID_SCREEN', message: expect.any(String) });
  });

  test.each([-1, NaN])('error > invalid maxPrice %s', (maxPrice) => {
    expect(sessionSearch(undefined, undefined, maxPrice))
      .toStrictEqual({ error: 'INVALID_PRICE', message: expect.any(String) });
  });
});

describe('sessionBook', () => {
  let id: number;
  beforeEach(() => {
    id = idOf(add('Dune', 'A', '18:30', 10, 20));
  });

  test('success > returns total and reduces seats', () => {
    expect(sessionBook(id, 3)).toStrictEqual({ total: 60 });
    expect(sessionList().sessions[0]?.seatsAvailable).toBe(7);
  });

  test('success > can book exactly the remaining seats', () => {
    expect(sessionBook(id, 10)).toStrictEqual({ total: 200 });
  });

  test('error > invalid session id', () => {
    expect(sessionBook(id + 1, 1)).toStrictEqual({ error: 'INVALID_SESSION_ID', message: expect.any(String) });
  });

  test.each([0, -2, 1.5, NaN])('error > invalid tickets %s', (tickets) => {
    expect(sessionBook(id, tickets)).toStrictEqual({ error: 'INVALID_TICKETS', message: expect.any(String) });
  });

  test('error > not enough seats (and seats unchanged)', () => {
    expect(sessionBook(id, 11)).toStrictEqual({ error: 'NOT_ENOUGH_SEATS', message: expect.any(String) });
    expect(sessionList().sessions[0]?.seatsAvailable).toBe(10);
  });
});

describe('sessionRemove', () => {
  let id: number;
  beforeEach(() => {
    id = idOf(add());
  });

  test('success > manager removes session', () => {
    expect(sessionRemove('manager', id)).toStrictEqual({});
    expect(sessionList()).toStrictEqual({ sessions: [] });
  });

  test.each(['staff', 'Manager', ''])('error > role "%s" is not manager', (role) => {
    expect(sessionRemove(role, id)).toStrictEqual({ error: 'INVALID_ROLE', message: expect.any(String) });
  });

  test('error > role missing', () => {
    expect(sessionRemove(undefined, id)).toStrictEqual({ error: 'INVALID_ROLE', message: expect.any(String) });
  });

  test('error > invalid id', () => {
    expect(sessionRemove('manager', id + 1)).toStrictEqual({ error: 'INVALID_SESSION_ID', message: expect.any(String) });
  });

  test('role is checked before the id', () => {
    expect(sessionRemove('staff', 999)).toStrictEqual({ error: 'INVALID_ROLE', message: expect.any(String) });
  });

  test('ids are not reused after deletion', () => {
    sessionRemove('manager', id);
    expect(add('Barbie', 'B')).toStrictEqual({ sessionId: id + 1 });
  });
});

describe('clear', () => {
  test('returns {} and empties data', () => {
    add();
    expect(clear()).toStrictEqual({});
    expect(sessionList()).toStrictEqual({ sessions: [] });
  });
});
