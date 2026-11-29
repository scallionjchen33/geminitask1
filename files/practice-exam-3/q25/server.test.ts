import { describe, test, expect, beforeEach } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

///////////////////////////////////////////////////////////////////////////////
// Request Helpers
///////////////////////////////////////////////////////////////////////////////

const wrap = (res: { statusCode: number | string, getJSON: () => any }) => ({
  status: res.statusCode as number,
  body: res.getJSON(),
});

function clear() {
  return wrap(request('DELETE', SERVER_URL + '/clear'));
}

function sessionAdd(movie: string, screen: string, time: string, seatsAvailable: number, price: number) {
  return wrap(request('POST', SERVER_URL + '/session/add', { json: { movie, screen, time, seatsAvailable, price } }));
}

function sessionList() {
  return wrap(request('GET', SERVER_URL + '/session/list'));
}

function sessionSearch(movie?: string, screen?: string, maxPrice?: number) {
  return wrap(request('GET', SERVER_URL + '/session/search', { qs: { movie, screen, maxPrice } }));
}

function sessionBook(sessionId: number, tickets: number) {
  return wrap(request('POST', SERVER_URL + `/session/${sessionId}/book`, { json: { tickets } }));
}

function sessionRemove(role: string, sessionId: number) {
  return wrap(request('DELETE', SERVER_URL + `/session/${sessionId}`, { headers: { role } }));
}

const err = (code: string) => ({ error: code, message: expect.any(String) });

beforeEach(() => {
  clear();
});

///////////////////////////////////////////////////////////////////////////////
// Tests
///////////////////////////////////////////////////////////////////////////////

describe('POST /session/add', () => {
  test('success', () => {
    const { status, body } = sessionAdd('Dune', 'A', '18:30', 100, 20);
    expect(status).toBe(200);
    expect(body).toStrictEqual({ sessionId: 1 });
  });

  test.each([
    ['INVALID_MOVIE', ['', 'A', '18:30', 100, 20]],
    ['INVALID_SCREEN', ['Dune', 'Q', '18:30', 100, 20]],
    ['INVALID_TIME', ['Dune', 'A', '25:00', 100, 20]],
    ['INVALID_SEATS', ['Dune', 'A', '18:30', 0, 20]],
    ['INVALID_PRICE', ['Dune', 'A', '18:30', 100, 1]],
  ] as const)('error %s', (code, args) => {
    const { status, body } = sessionAdd(...(args as unknown as Parameters<typeof sessionAdd>));
    expect(status).toBe(400);
    expect(body).toStrictEqual(err(code));
  });

  test('error INVALID_SESSION on duplicate', () => {
    sessionAdd('Dune', 'A', '18:30', 100, 20);
    const { status, body } = sessionAdd('Dune', 'A', '18:30', 50, 25);
    expect(status).toBe(400);
    expect(body).toStrictEqual(err('INVALID_SESSION'));
  });
});

describe('GET /session/list', () => {
  test('empty', () => {
    expect(sessionList()).toStrictEqual({ status: 200, body: { sessions: [] } });
  });

  test('lists in creation order', () => {
    sessionAdd('Dune', 'A', '18:30', 100, 20);
    sessionAdd('Barbie', 'B', '12:00', 50, 12);
    const { status, body } = sessionList();
    expect(status).toBe(200);
    expect(body.sessions.map((s: { movie: string }) => s.movie)).toStrictEqual(['Dune', 'Barbie']);
  });
});

describe('GET /session/search', () => {
  beforeEach(() => {
    sessionAdd('Dune', 'A', '18:30', 100, 20);
    sessionAdd('Dune: Part Two', 'B', '20:00', 100, 30);
    sessionAdd('Barbie', 'A', '12:00', 50, 12);
  });

  test('no filters', () => {
    expect(sessionSearch().body.sessions).toHaveLength(3);
  });

  test('combined filters', () => {
    const { status, body } = sessionSearch('dune', 'A', 25);
    expect(status).toBe(200);
    expect(body.sessions).toHaveLength(1);
    expect(body.sessions[0].sessionId).toBe(1);
  });

  test('maxPrice only', () => {
    expect(sessionSearch(undefined, undefined, 12).body.sessions).toHaveLength(1);
  });

  test('error INVALID_SCREEN', () => {
    expect(sessionSearch(undefined, 'Z')).toStrictEqual({ status: 400, body: err('INVALID_SCREEN') });
  });

  test('error INVALID_PRICE', () => {
    expect(sessionSearch(undefined, undefined, -5)).toStrictEqual({ status: 400, body: err('INVALID_PRICE') });
  });
});

describe('POST /session/{sessionId}/book', () => {
  let id: number;
  beforeEach(() => {
    id = sessionAdd('Dune', 'A', '18:30', 10, 20).body.sessionId;
  });

  test('success', () => {
    expect(sessionBook(id, 2)).toStrictEqual({ status: 200, body: { total: 40 } });
    expect(sessionList().body.sessions[0].seatsAvailable).toBe(8);
  });

  test('error INVALID_SESSION_ID', () => {
    expect(sessionBook(id + 1, 1)).toStrictEqual({ status: 400, body: err('INVALID_SESSION_ID') });
  });

  test('error INVALID_TICKETS', () => {
    expect(sessionBook(id, 0)).toStrictEqual({ status: 400, body: err('INVALID_TICKETS') });
  });

  test('error NOT_ENOUGH_SEATS', () => {
    expect(sessionBook(id, 11)).toStrictEqual({ status: 400, body: err('NOT_ENOUGH_SEATS') });
  });
});

describe('DELETE /session/{sessionId}', () => {
  let id: number;
  beforeEach(() => {
    id = sessionAdd('Dune', 'A', '18:30', 10, 20).body.sessionId;
  });

  test('success', () => {
    expect(sessionRemove('manager', id)).toStrictEqual({ status: 200, body: {} });
    expect(sessionList().body.sessions).toStrictEqual([]);
  });

  test('error INVALID_ROLE (403)', () => {
    expect(sessionRemove('student', id)).toStrictEqual({ status: 403, body: err('INVALID_ROLE') });
  });

  test('error INVALID_SESSION_ID (400)', () => {
    expect(sessionRemove('manager', id + 1)).toStrictEqual({ status: 400, body: err('INVALID_SESSION_ID') });
  });

  test('ids are not reused', () => {
    sessionRemove('manager', id);
    expect(sessionAdd('Barbie', 'B', '12:00', 50, 12).body).toStrictEqual({ sessionId: id + 1 });
  });
});

describe('DELETE /clear', () => {
  test('returns {}', () => {
    sessionAdd('Dune', 'A', '18:30', 100, 20);
    expect(clear()).toStrictEqual({ status: 200, body: {} });
    expect(sessionList().body.sessions).toStrictEqual([]);
  });
});
