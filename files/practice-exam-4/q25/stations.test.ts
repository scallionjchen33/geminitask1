import { describe, test, expect, beforeEach } from 'vitest';
import {
  stationAdd, stationList, stationSearch, stationChangeBikes, stationRemove, clear,
} from './stations.ts';

const add = (name = 'Central', suburb = 'Sydney', capacity = 20, bikes = 10) =>
  stationAdd(name, suburb, capacity, bikes);
const idOf = (r: object) => (r as { stationId: number }).stationId;
const names = (r: object) => (r as { stations: { name: string }[] }).stations.map(s => s.name);
const err = (code: string) => ({ error: code, message: expect.any(String) });

beforeEach(() => {
  clear();
});

describe('stationAdd', () => {
  test('success > incrementing ids', () => {
    expect(add()).toStrictEqual({ stationId: 1 });
    expect(add('Town Hall')).toStrictEqual({ stationId: 2 });
  });

  test.each([
    ['empty name', ['', 'Sydney', 20, 10], 'INVALID_NAME'],
    ['long name', ['x'.repeat(31), 'Sydney', 20, 10], 'INVALID_NAME'],
    ['empty suburb', ['A', '', 20, 10], 'INVALID_SUBURB'],
    ['capacity too small', ['A', 'S', 4, 0], 'INVALID_CAPACITY'],
    ['capacity too big', ['A', 'S', 51, 0], 'INVALID_CAPACITY'],
    ['capacity fractional', ['A', 'S', 10.5, 0], 'INVALID_CAPACITY'],
    ['negative bikes', ['A', 'S', 20, -1], 'INVALID_BIKES'],
    ['bikes over capacity', ['A', 'S', 20, 21], 'INVALID_BIKES'],
    ['fractional bikes', ['A', 'S', 20, 1.5], 'INVALID_BIKES'],
  ] as const)('error > %s', (_name, args, code) => {
    expect(stationAdd(...(args as unknown as Parameters<typeof stationAdd>))).toStrictEqual(err(code));
  });

  test('error > duplicate name', () => {
    add();
    expect(add('Central', 'Other')).toStrictEqual(err('INVALID_STATION'));
  });

  test('boundaries are allowed', () => {
    expect(stationAdd('Min', 'S', 5, 0)).toStrictEqual({ stationId: 1 });
    expect(stationAdd('Max', 'S', 50, 50)).toStrictEqual({ stationId: 2 });
  });
});

describe('stationList', () => {
  test('empty initially', () => {
    expect(stationList()).toStrictEqual({ stations: [] });
  });
  test('creation order', () => {
    add('B'); add('A');
    expect(names(stationList())).toStrictEqual(['B', 'A']);
  });
});

describe('stationSearch', () => {
  beforeEach(() => {
    add('Central', 'Sydney', 20, 0);   // empty, has space
    add('Town Hall', 'Sydney', 10, 10); // full
    add('Bondi', 'Bondi', 30, 15);
  });

  test('no filters', () => {
    expect(names(stationSearch())).toStrictEqual(['Central', 'Town Hall', 'Bondi']);
  });
  test('suburb is case-insensitive exact', () => {
    expect(names(stationSearch('sYdNeY'))).toStrictEqual(['Central', 'Town Hall']);
    expect(names(stationSearch('Syd'))).toStrictEqual([]);
  });
  test('minBikes is inclusive', () => {
    expect(names(stationSearch(undefined, 10))).toStrictEqual(['Town Hall', 'Bondi']);
  });
  test('hasSpace true', () => {
    expect(names(stationSearch(undefined, undefined, 'true'))).toStrictEqual(['Central', 'Bondi']);
  });
  test('hasSpace false', () => {
    expect(names(stationSearch(undefined, undefined, 'false'))).toStrictEqual(['Town Hall']);
  });
  test('combined filters', () => {
    expect(names(stationSearch('sydney', 1, 'true'))).toStrictEqual([]);
    expect(names(stationSearch('sydney', 1, 'false'))).toStrictEqual(['Town Hall']);
  });
  test.each([-1, NaN])('error > minBikes %s', (m) => {
    expect(stationSearch(undefined, m)).toStrictEqual(err('INVALID_MIN_BIKES'));
  });
  test.each(['yes', 'TRUE', ''])('error > hasSpace "%s"', (h) => {
    expect(stationSearch(undefined, undefined, h)).toStrictEqual(err('INVALID_HAS_SPACE'));
  });
});

describe('stationChangeBikes', () => {
  let id: number;
  beforeEach(() => {
    id = idOf(add('Central', 'Sydney', 10, 5));
  });

  test('rent bikes (negative change)', () => {
    expect(stationChangeBikes(id, -3)).toStrictEqual({ bikesAvailable: 2 });
  });
  test('return bikes (positive change)', () => {
    expect(stationChangeBikes(id, 4)).toStrictEqual({ bikesAvailable: 9 });
  });
  test('can take the last bike and fill the last dock', () => {
    expect(stationChangeBikes(id, -5)).toStrictEqual({ bikesAvailable: 0 });
    expect(stationChangeBikes(id, 10)).toStrictEqual({ bikesAvailable: 10 });
  });
  test('error > invalid station id', () => {
    expect(stationChangeBikes(id + 1, 1)).toStrictEqual(err('INVALID_STATION_ID'));
  });
  test.each([0, 1.5, NaN])('error > invalid change %s', (c) => {
    expect(stationChangeBikes(id, c)).toStrictEqual(err('INVALID_CHANGE'));
  });
  test('error > insufficient bikes (unchanged)', () => {
    expect(stationChangeBikes(id, -6)).toStrictEqual(err('INSUFFICIENT_BIKES'));
    expect(stationList().stations[0]?.bikesAvailable).toBe(5);
  });
  test('error > station full (unchanged)', () => {
    expect(stationChangeBikes(id, 6)).toStrictEqual(err('STATION_FULL'));
    expect(stationList().stations[0]?.bikesAvailable).toBe(5);
  });
  test('id is checked before change', () => {
    expect(stationChangeBikes(999, 0)).toStrictEqual(err('INVALID_STATION_ID'));
  });
});

describe('stationRemove', () => {
  let id: number;
  beforeEach(() => {
    id = idOf(add());
  });

  test('success', () => {
    expect(stationRemove('admin', id)).toStrictEqual({});
    expect(stationList()).toStrictEqual({ stations: [] });
  });
  test.each(['user', 'Admin', ''])('error > role "%s"', (role) => {
    expect(stationRemove(role, id)).toStrictEqual(err('INVALID_ROLE'));
  });
  test('error > role missing', () => {
    expect(stationRemove(undefined, id)).toStrictEqual(err('INVALID_ROLE'));
  });
  test('error > invalid id', () => {
    expect(stationRemove('admin', id + 1)).toStrictEqual(err('INVALID_STATION_ID'));
  });
  test('role is checked before id', () => {
    expect(stationRemove('user', 999)).toStrictEqual(err('INVALID_ROLE'));
  });
  test('ids are not reused', () => {
    stationRemove('admin', id);
    expect(add('Other')).toStrictEqual({ stationId: id + 1 });
  });
});

describe('clear', () => {
  test('returns {} and empties data', () => {
    add();
    expect(clear()).toStrictEqual({});
    expect(stationList()).toStrictEqual({ stations: [] });
  });
});
