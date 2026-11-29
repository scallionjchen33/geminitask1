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

function stationAdd(name: string, suburb: string, capacity: number, bikesAvailable: number) {
  return wrap(request('POST', SERVER_URL + '/station/add', { json: { name, suburb, capacity, bikesAvailable } }));
}

function stationList() {
  return wrap(request('GET', SERVER_URL + '/station/list'));
}

function stationSearch(suburb?: string, minBikes?: number, hasSpace?: string) {
  return wrap(request('GET', SERVER_URL + '/station/search', { qs: { suburb, minBikes, hasSpace } }));
}

function stationChangeBikes(stationId: number, change: number) {
  return wrap(request('PUT', SERVER_URL + `/station/${stationId}/bikes`, { json: { change } }));
}

function stationRemove(role: string, stationId: number) {
  return wrap(request('DELETE', SERVER_URL + `/station/${stationId}`, { headers: { role } }));
}

const err = (code: string) => ({ error: code, message: expect.any(String) });

beforeEach(() => {
  clear();
});

///////////////////////////////////////////////////////////////////////////////
// Tests
///////////////////////////////////////////////////////////////////////////////

describe('POST /station/add', () => {
  test('success', () => {
    expect(stationAdd('Central', 'Sydney', 20, 10)).toStrictEqual({ status: 200, body: { stationId: 1 } });
  });

  test.each([
    ['INVALID_NAME', ['', 'Sydney', 20, 10]],
    ['INVALID_SUBURB', ['A', '', 20, 10]],
    ['INVALID_CAPACITY', ['A', 'S', 2, 0]],
    ['INVALID_BIKES', ['A', 'S', 20, 25]],
  ] as const)('error %s', (code, args) => {
    const r = stationAdd(...(args as unknown as Parameters<typeof stationAdd>));
    expect(r).toStrictEqual({ status: 400, body: err(code) });
  });

  test('error INVALID_STATION on duplicate name', () => {
    stationAdd('Central', 'Sydney', 20, 10);
    expect(stationAdd('Central', 'Bondi', 20, 10)).toStrictEqual({ status: 400, body: err('INVALID_STATION') });
  });
});

describe('GET /station/list', () => {
  test('empty', () => {
    expect(stationList()).toStrictEqual({ status: 200, body: { stations: [] } });
  });
  test('creation order', () => {
    stationAdd('B', 'S', 10, 1);
    stationAdd('A', 'S', 10, 1);
    expect(stationList().body.stations.map((s: { name: string }) => s.name)).toStrictEqual(['B', 'A']);
  });
});

describe('GET /station/search', () => {
  beforeEach(() => {
    stationAdd('Central', 'Sydney', 20, 0);
    stationAdd('Town Hall', 'Sydney', 10, 10);
    stationAdd('Bondi', 'Bondi', 30, 15);
  });

  test('no filters', () => {
    expect(stationSearch().body.stations).toHaveLength(3);
  });
  test('suburb + minBikes', () => {
    const { status, body } = stationSearch('sydney', 5);
    expect(status).toBe(200);
    expect(body.stations.map((s: { name: string }) => s.name)).toStrictEqual(['Town Hall']);
  });
  test('hasSpace true / false', () => {
    expect(stationSearch(undefined, undefined, 'true').body.stations).toHaveLength(2);
    expect(stationSearch(undefined, undefined, 'false').body.stations).toHaveLength(1);
  });
  test('error INVALID_MIN_BIKES', () => {
    expect(stationSearch(undefined, -1)).toStrictEqual({ status: 400, body: err('INVALID_MIN_BIKES') });
    expect(stationSearch(undefined, 'abc' as unknown as number)).toStrictEqual({ status: 400, body: err('INVALID_MIN_BIKES') });
  });
  test('error INVALID_HAS_SPACE', () => {
    expect(stationSearch(undefined, undefined, 'maybe')).toStrictEqual({ status: 400, body: err('INVALID_HAS_SPACE') });
  });
});

describe('PUT /station/{stationId}/bikes', () => {
  let id: number;
  beforeEach(() => {
    id = stationAdd('Central', 'Sydney', 10, 5).body.stationId;
  });

  test('rent and return', () => {
    expect(stationChangeBikes(id, -2)).toStrictEqual({ status: 200, body: { bikesAvailable: 3 } });
    expect(stationChangeBikes(id, 4)).toStrictEqual({ status: 200, body: { bikesAvailable: 7 } });
  });
  test('errors', () => {
    expect(stationChangeBikes(id + 1, 1)).toStrictEqual({ status: 400, body: err('INVALID_STATION_ID') });
    expect(stationChangeBikes(id, 0)).toStrictEqual({ status: 400, body: err('INVALID_CHANGE') });
    expect(stationChangeBikes(id, -6)).toStrictEqual({ status: 400, body: err('INSUFFICIENT_BIKES') });
    expect(stationChangeBikes(id, 6)).toStrictEqual({ status: 400, body: err('STATION_FULL') });
  });
});

describe('DELETE /station/{stationId}', () => {
  let id: number;
  beforeEach(() => {
    id = stationAdd('Central', 'Sydney', 10, 5).body.stationId;
  });

  test('success', () => {
    expect(stationRemove('admin', id)).toStrictEqual({ status: 200, body: {} });
    expect(stationList().body.stations).toStrictEqual([]);
  });
  test('error INVALID_ROLE is 403', () => {
    expect(stationRemove('user', id)).toStrictEqual({ status: 403, body: err('INVALID_ROLE') });
  });
  test('error INVALID_STATION_ID is 400', () => {
    expect(stationRemove('admin', id + 1)).toStrictEqual({ status: 400, body: err('INVALID_STATION_ID') });
  });
  test('ids are not reused', () => {
    stationRemove('admin', id);
    expect(stationAdd('Other', 'S', 10, 1).body).toStrictEqual({ stationId: id + 1 });
  });
});

describe('DELETE /clear', () => {
  test('returns {}', () => {
    stationAdd('Central', 'Sydney', 20, 10);
    expect(clear()).toStrictEqual({ status: 200, body: {} });
    expect(stationList().body.stations).toStrictEqual([]);
  });
});
