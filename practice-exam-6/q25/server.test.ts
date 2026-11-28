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

function lotAdd(name: string, spaces: number, hourlyRate: number) {
  return wrap(request('POST', SERVER_URL + '/lot/add', { json: { name, spaces, hourlyRate } }));
}

function lotSearch(name?: string, minFree?: number | string, maxRate?: number | string) {
  return wrap(request('GET', SERVER_URL + '/lot/search', { qs: { name, minFree, maxRate } }));
}

function lotEnter(lotId: number, plate: string) {
  return wrap(request('POST', SERVER_URL + `/lot/${lotId}/enter`, { json: { plate } }));
}

function ticketExit(ticketId: number, hours: number) {
  return wrap(request('POST', SERVER_URL + `/ticket/${ticketId}/exit`, { json: { hours } }));
}

function lotRemove(role: string, lotId: number) {
  return wrap(request('DELETE', SERVER_URL + `/lot/${lotId}`, { headers: { role } }));
}

const err = (code: string) => ({ error: code, message: expect.any(String) });

beforeEach(() => {
  clear();
});

///////////////////////////////////////////////////////////////////////////////
// Tests
///////////////////////////////////////////////////////////////////////////////

describe('POST /lot/add', () => {
  test('success', () => {
    expect(lotAdd('Central', 10, 5)).toStrictEqual({ status: 200, body: { lotId: 1 } });
  });
  test.each([
    ['INVALID_NAME', ['', 10, 5]],
    ['INVALID_SPACES', ['A', 0, 5]],
    ['INVALID_RATE', ['A', 10, 0]],
  ] as const)('error %s', (code, args) => {
    expect(lotAdd(...(args as unknown as Parameters<typeof lotAdd>))).toStrictEqual({ status: 400, body: err(code) });
  });
  test('error INVALID_LOT on duplicate name', () => {
    lotAdd('Central', 10, 5);
    expect(lotAdd('central', 10, 5)).toStrictEqual({ status: 400, body: err('INVALID_LOT') });
  });
});

describe('GET /lot/search', () => {
  beforeEach(() => {
    lotAdd('Central Station', 2, 10);
    lotAdd('North Mall', 50, 4);
    lotAdd('Central Library', 5, 6);
    lotEnter(1, 'AAA111');
    lotEnter(1, 'BBB222');
  });

  test('no filters', () => {
    const { status, body } = lotSearch();
    expect(status).toBe(200);
    expect(body.lots).toHaveLength(3);
  });
  test('combined filters (query strings converted to numbers)', () => {
    const { body } = lotSearch('central', 1, 7);
    expect(body.lots.map((l: { name: string }) => l.name)).toStrictEqual(['Central Library']);
  });
  test('minFree and maxRate alone', () => {
    expect(lotSearch(undefined, 5).body.lots).toHaveLength(2);
    expect(lotSearch(undefined, undefined, 4).body.lots).toHaveLength(1);
  });
  test('errors', () => {
    expect(lotSearch(undefined, -1)).toStrictEqual({ status: 400, body: err('INVALID_MIN_FREE') });
    expect(lotSearch(undefined, 'abc')).toStrictEqual({ status: 400, body: err('INVALID_MIN_FREE') });
    expect(lotSearch(undefined, undefined, 0)).toStrictEqual({ status: 400, body: err('INVALID_MAX_RATE') });
  });
});

describe('POST /lot/{lotId}/enter', () => {
  let id: number;
  beforeEach(() => {
    id = lotAdd('Small', 1, 5).body.lotId;
  });

  test('success', () => {
    expect(lotEnter(id, 'AAA111')).toStrictEqual({ status: 200, body: { ticketId: 1 } });
  });
  test('errors', () => {
    expect(lotEnter(id + 1, 'AAA111')).toStrictEqual({ status: 400, body: err('INVALID_LOT_ID') });
    expect(lotEnter(id, 'bad plate')).toStrictEqual({ status: 400, body: err('INVALID_PLATE') });
    lotEnter(id, 'AAA111');
    expect(lotEnter(id, 'AAA111')).toStrictEqual({ status: 400, body: err('ALREADY_PARKED') });
    expect(lotEnter(id, 'BBB222')).toStrictEqual({ status: 400, body: err('LOT_FULL') });
  });
});

describe('POST /ticket/{ticketId}/exit', () => {
  let ticket: number;
  beforeEach(() => {
    const id = lotAdd('Small', 2, 5).body.lotId;
    ticket = lotEnter(id, 'AAA111').body.ticketId;
  });

  test('success', () => {
    expect(ticketExit(ticket, 3)).toStrictEqual({ status: 200, body: { fee: 15 } });
  });
  test('errors', () => {
    expect(ticketExit(ticket + 1, 1)).toStrictEqual({ status: 400, body: err('INVALID_TICKET_ID') });
    expect(ticketExit(ticket, 0)).toStrictEqual({ status: 400, body: err('INVALID_HOURS') });
    ticketExit(ticket, 1);
    expect(ticketExit(ticket, 1)).toStrictEqual({ status: 400, body: err('INVALID_TICKET_ID') });
  });
});

describe('DELETE /lot/{lotId}', () => {
  let id: number;
  beforeEach(() => {
    id = lotAdd('Central', 5, 5).body.lotId;
  });

  test('success', () => {
    expect(lotRemove('admin', id)).toStrictEqual({ status: 200, body: {} });
    expect(lotSearch().body.lots).toStrictEqual([]);
  });
  test('error INVALID_ROLE is 403', () => {
    expect(lotRemove('user', id)).toStrictEqual({ status: 403, body: err('INVALID_ROLE') });
  });
  test('error INVALID_LOT_ID and LOT_IN_USE are 400', () => {
    expect(lotRemove('admin', id + 1)).toStrictEqual({ status: 400, body: err('INVALID_LOT_ID') });
    lotEnter(id, 'AAA111');
    expect(lotRemove('admin', id)).toStrictEqual({ status: 400, body: err('LOT_IN_USE') });
  });
});

describe('DELETE /clear', () => {
  test('returns {}', () => {
    lotAdd('Central', 5, 5);
    expect(clear()).toStrictEqual({ status: 200, body: {} });
    expect(lotSearch().body.lots).toStrictEqual([]);
  });
});
