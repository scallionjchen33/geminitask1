import { describe, test, expect, beforeEach } from 'vitest';
import { lotAdd, lotSearch, lotEnter, ticketExit, lotRemove, clear } from './lots.ts';

const err = (code: string) => ({ error: code, message: expect.any(String) });
const add = (name = 'Central', spaces = 10, rate = 5) => lotAdd(name, spaces, rate);
const idOf = (r: object) => (r as { lotId: number }).lotId;
const ticketOf = (r: object) => (r as { ticketId: number }).ticketId;
const names = (r: object) => (r as { lots: { name: string }[] }).lots.map(l => l.name);

beforeEach(() => {
  clear();
});

describe('lotAdd', () => {
  test('success > incrementing ids', () => {
    expect(add()).toStrictEqual({ lotId: 1 });
    expect(add('North')).toStrictEqual({ lotId: 2 });
  });
  test.each([
    ['empty name', ['', 10, 5], 'INVALID_NAME'],
    ['long name', ['x'.repeat(31), 10, 5], 'INVALID_NAME'],
    ['zero spaces', ['A', 0, 5], 'INVALID_SPACES'],
    ['too many spaces', ['A', 501, 5], 'INVALID_SPACES'],
    ['fractional spaces', ['A', 2.5, 5], 'INVALID_SPACES'],
    ['zero rate', ['A', 10, 0], 'INVALID_RATE'],
    ['rate too high', ['A', 10, 50.5], 'INVALID_RATE'],
  ] as const)('error > %s', (_n, args, code) => {
    expect(lotAdd(...(args as unknown as Parameters<typeof lotAdd>))).toStrictEqual(err(code));
  });
  test('error > duplicate name (case-insensitive)', () => {
    add('Central');
    expect(add('CENTRAL')).toStrictEqual(err('INVALID_LOT'));
  });
});

describe('lotSearch', () => {
  beforeEach(() => {
    add('Central Station', 2, 10);
    add('North Mall', 50, 4);
    add('Central Library', 5, 6);
    lotEnter(1, 'AAA111');
    lotEnter(1, 'BBB222'); // Central Station is now full
  });

  test('no filters returns every lot with occupancy', () => {
    const r = lotSearch() as { lots: { name: string; occupied: number; free: number }[] };
    expect(r.lots.map(l => [l.name, l.occupied, l.free])).toStrictEqual([
      ['Central Station', 2, 0], ['North Mall', 0, 50], ['Central Library', 0, 5],
    ]);
  });
  test('name is a case-insensitive substring', () => {
    expect(names(lotSearch('cENtral'))).toStrictEqual(['Central Station', 'Central Library']);
  });
  test('minFree is inclusive', () => {
    expect(names(lotSearch(undefined, 5))).toStrictEqual(['North Mall', 'Central Library']);
    expect(names(lotSearch(undefined, 0))).toHaveLength(3);
  });
  test('maxRate is inclusive', () => {
    expect(names(lotSearch(undefined, undefined, 6))).toStrictEqual(['North Mall', 'Central Library']);
  });
  test('all filters combine', () => {
    expect(names(lotSearch('central', 1, 7))).toStrictEqual(['Central Library']);
  });
  test('summary has the lot details', () => {
    const r = lotSearch('north') as { lots: object[] };
    expect(r.lots[0]).toStrictEqual({
      lotId: 2, name: 'North Mall', spaces: 50, hourlyRate: 4, occupied: 0, free: 50,
    });
  });
  test.each([-1, NaN])('error > minFree %s', (v) => {
    expect(lotSearch(undefined, v)).toStrictEqual(err('INVALID_MIN_FREE'));
  });
  test.each([0, -3, NaN])('error > maxRate %s', (v) => {
    expect(lotSearch(undefined, undefined, v)).toStrictEqual(err('INVALID_MAX_RATE'));
  });
});

describe('lotEnter', () => {
  let id: number;
  beforeEach(() => {
    id = idOf(add('Small', 2, 5));
  });

  test('success > ticket ids increment globally', () => {
    const other = idOf(add('Other', 5, 5));
    expect(lotEnter(id, 'AAA111')).toStrictEqual({ ticketId: 1 });
    expect(lotEnter(other, 'BBB222')).toStrictEqual({ ticketId: 2 });
  });
  test('error > invalid lot', () => {
    expect(lotEnter(id + 1, 'AAA111')).toStrictEqual(err('INVALID_LOT_ID'));
  });
  test.each(['', 'abc123', 'TOOLONG999', 'AB-12'])('error > plate "%s"', (plate) => {
    expect(lotEnter(id, plate)).toStrictEqual(err('INVALID_PLATE'));
  });
  test('error > already parked (even in another lot)', () => {
    const other = idOf(add('Other', 5, 5));
    lotEnter(id, 'AAA111');
    expect(lotEnter(other, 'AAA111')).toStrictEqual(err('ALREADY_PARKED'));
  });
  test('error > full', () => {
    lotEnter(id, 'AAA111');
    lotEnter(id, 'BBB222');
    expect(lotEnter(id, 'CCC333')).toStrictEqual(err('LOT_FULL'));
  });
  test('error order > plate is checked before full', () => {
    lotEnter(id, 'AAA111');
    lotEnter(id, 'BBB222');
    expect(lotEnter(id, 'bad plate')).toStrictEqual(err('INVALID_PLATE'));
    expect(lotEnter(id, 'AAA111')).toStrictEqual(err('ALREADY_PARKED'));
  });
});

describe('ticketExit', () => {
  let id: number;
  let ticket: number;
  beforeEach(() => {
    id = idOf(add('Small', 2, 5));
    ticket = ticketOf(lotEnter(id, 'AAA111'));
  });

  test('success > fee is hours x rate and space is freed', () => {
    expect(ticketExit(ticket, 3)).toStrictEqual({ fee: 15 });
    expect((lotSearch('small') as { lots: { free: number }[] }).lots[0]?.free).toBe(2);
  });
  test('a car can re-enter after exiting, with a new ticket', () => {
    ticketExit(ticket, 1);
    expect(lotEnter(id, 'AAA111')).toStrictEqual({ ticketId: ticket + 1 });
  });
  test('error > unknown ticket', () => {
    expect(ticketExit(ticket + 1, 1)).toStrictEqual(err('INVALID_TICKET_ID'));
  });
  test('error > a ticket can only be used once', () => {
    ticketExit(ticket, 1);
    expect(ticketExit(ticket, 1)).toStrictEqual(err('INVALID_TICKET_ID'));
  });
  test.each([0, 73, 1.5, -1])('error > hours %s', (h) => {
    expect(ticketExit(ticket, h)).toStrictEqual(err('INVALID_HOURS'));
  });
  test('invalid hours do not use up the ticket', () => {
    ticketExit(ticket, 0);
    expect(ticketExit(ticket, 2)).toStrictEqual({ fee: 10 });
  });
});

describe('lotRemove', () => {
  let id: number;
  beforeEach(() => {
    id = idOf(add());
  });

  test('success', () => {
    expect(lotRemove('admin', id)).toStrictEqual({});
    expect(lotSearch()).toStrictEqual({ lots: [] });
  });
  test.each(['user', 'Admin', ''])('error > role "%s"', (role) => {
    expect(lotRemove(role, id)).toStrictEqual(err('INVALID_ROLE'));
  });
  test('error > role missing', () => {
    expect(lotRemove(undefined, id)).toStrictEqual(err('INVALID_ROLE'));
  });
  test('error > invalid id', () => {
    expect(lotRemove('admin', id + 1)).toStrictEqual(err('INVALID_LOT_ID'));
  });
  test('error > cars still parked', () => {
    const t = ticketOf(lotEnter(id, 'AAA111'));
    expect(lotRemove('admin', id)).toStrictEqual(err('LOT_IN_USE'));
    ticketExit(t, 1);
    expect(lotRemove('admin', id)).toStrictEqual({});
  });
  test('role is checked before id', () => {
    expect(lotRemove('user', 999)).toStrictEqual(err('INVALID_ROLE'));
  });
  test('lot ids are not reused', () => {
    lotRemove('admin', id);
    expect(add('New')).toStrictEqual({ lotId: id + 1 });
  });
});

describe('clear', () => {
  test('returns {} and empties data', () => {
    const id = idOf(add());
    lotEnter(id, 'AAA111');
    expect(clear()).toStrictEqual({});
    expect(lotSearch()).toStrictEqual({ lots: [] });
    expect(add()).toStrictEqual({ lotId: 1 });
    expect(lotEnter(1, 'AAA111')).toStrictEqual({ ticketId: 1 });
  });
});
