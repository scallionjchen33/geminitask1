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

// Only send the headers that are given
const hdr = (userid?: string | number, role?: string) => {
  const h: Record<string, string> = {};
  if (userid !== undefined) h.userid = String(userid);
  if (role !== undefined) h.role = role;
  return h;
};

const clear = () => wrap(request('DELETE', SERVER_URL + '/clear'));

const create = (userid: string | number | undefined, title: string, description = 'desc') =>
  wrap(request('POST', SERVER_URL + '/ticket/create', { headers: hdr(userid), json: { title, description } }));

const list = (userid?: string | number, role?: string, status?: string) =>
  wrap(request('GET', SERVER_URL + '/ticket/list', { headers: hdr(userid, role), qs: status === undefined ? {} : { status } }));

const assign = (userid: string | number | undefined, role: string | undefined, ticketId: number, agentId: number) =>
  wrap(request('PUT', SERVER_URL + `/ticket/${ticketId}/assign`, { headers: hdr(userid, role), json: { agentId } }));

const close = (userid: string | number | undefined, role: string | undefined, ticketId: number) =>
  wrap(request('POST', SERVER_URL + `/ticket/${ticketId}/close`, { headers: hdr(userid, role) }));

const error = (code: string) => expect.objectContaining({ error: code });

beforeEach(() => {
  clear();
});

describe('DELETE /clear', () => {
  test('returns 200 {}', () => {
    expect(clear()).toStrictEqual({ status: 200, body: {} });
  });
});

describe('POST /ticket/create', () => {
  test('success', () => {
    expect(create(1, 'Printer broken')).toStrictEqual({ status: 200, body: { ticketId: 1 } });
    expect(create(2, 'Wifi')).toStrictEqual({ status: 200, body: { ticketId: 2 } });
  });
  test('missing userid header -> 401', () => {
    const r = create(undefined, 'Title');
    expect(r.status).toBe(401);
    expect(r.body).toStrictEqual(error('INVALID_USER'));
  });
  test('non-numeric userid header -> 401', () => {
    expect(create('abc', 'Title').status).toBe(401);
  });
  test('invalid title -> 400', () => {
    const r = create(1, '');
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_TITLE'));
  });
});

describe('GET /ticket/list', () => {
  beforeEach(() => {
    create(1, 'A');
    create(2, 'B');
    assign(9, 'agent', 2, 9);
  });

  test('customer sees only theirs', () => {
    expect(list(1, 'customer')).toStrictEqual({ status: 200, body: { tickets: [{ ticketId: 1, title: 'A', status: 'open' }] } });
  });
  test('agent sees all, with an optional status filter', () => {
    expect(list(9, 'agent').body.tickets).toHaveLength(2);
    expect(list(9, 'agent', 'assigned')).toStrictEqual({ status: 200, body: { tickets: [{ ticketId: 2, title: 'B', status: 'assigned' }] } });
  });
  test('missing userid -> 401', () => {
    expect(list(undefined, 'agent').status).toBe(401);
  });
  test('invalid or missing role -> 403', () => {
    const r = list(1, 'boss');
    expect(r.status).toBe(403);
    expect(r.body).toStrictEqual(error('INVALID_ROLE'));
    expect(list(1).status).toBe(403);
  });
  test('invalid status -> 400', () => {
    const r = list(9, 'agent', 'done');
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_STATUS'));
  });
});

describe('PUT /ticket/:ticketId/assign', () => {
  beforeEach(() => {
    create(1, 'A');
  });

  test('success', () => {
    expect(assign(9, 'agent', 1, 9)).toStrictEqual({ status: 200, body: {} });
    expect(list(9, 'agent', 'assigned').body.tickets).toHaveLength(1);
  });
  test('missing userid -> 401', () => {
    expect(assign(undefined, 'agent', 1, 9).status).toBe(401);
  });
  test('customers cannot assign -> 403', () => {
    const r = assign(1, 'customer', 1, 9);
    expect(r.status).toBe(403);
    expect(r.body).toStrictEqual(error('INVALID_ROLE'));
  });
  test('unknown ticket -> 400', () => {
    const r = assign(9, 'agent', 99, 9);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_TICKET'));
  });
  test('invalid agent -> 400', () => {
    expect(assign(9, 'agent', 1, 0).status).toBe(400);
  });
  test('closed ticket -> 400', () => {
    close(9, 'agent', 1);
    const r = assign(9, 'agent', 1, 9);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_STATE'));
  });
});

describe('POST /ticket/:ticketId/close', () => {
  beforeEach(() => {
    create(1, 'A');
  });

  test('owner closes', () => {
    expect(close(1, 'customer', 1)).toStrictEqual({ status: 200, body: {} });
  });
  test('agent closes', () => {
    expect(close(9, 'agent', 1)).toStrictEqual({ status: 200, body: {} });
  });
  test('missing userid -> 401', () => {
    expect(close(undefined, 'customer', 1).status).toBe(401);
  });
  test('invalid role -> 403', () => {
    expect(close(1, 'boss', 1).status).toBe(403);
  });
  test("someone else's ticket -> 403 NOT_OWNER", () => {
    const r = close(2, 'customer', 1);
    expect(r.status).toBe(403);
    expect(r.body).toStrictEqual(error('NOT_OWNER'));
  });
  test('unknown ticket -> 400', () => {
    expect(close(1, 'customer', 99).status).toBe(400);
  });
  test('already closed -> 400', () => {
    close(1, 'customer', 1);
    const r = close(1, 'customer', 1);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_STATE'));
  });
});
