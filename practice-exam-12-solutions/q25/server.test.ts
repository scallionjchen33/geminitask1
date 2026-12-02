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

// Only send the owner header when an owner is given
const hdr = (owner?: string) => (owner === undefined ? {} : { owner });

const clear = () => wrap(request('DELETE', SERVER_URL + '/clear'));

const create = (owner: string | undefined, url: string, alias?: string) =>
  wrap(request('POST', SERVER_URL + '/link/create', { headers: hdr(owner), json: { url, alias } }));

const follow = (code: string) => wrap(request('GET', SERVER_URL + `/link/${code}`));

const remove = (owner: string | undefined, code: string) =>
  wrap(request('DELETE', SERVER_URL + `/link/${code}`, { headers: hdr(owner) }));

const list = (owner: string | undefined, sort?: string) =>
  wrap(request('GET', SERVER_URL + '/links', { headers: hdr(owner), qs: sort === undefined ? {} : { sort } }));

const error = (code: string) => expect.objectContaining({ error: code });

beforeEach(() => {
  clear();
});

describe('DELETE /clear', () => {
  test('returns 200 {}', () => {
    expect(clear()).toStrictEqual({ status: 200, body: {} });
  });
});

describe('POST /link/create', () => {
  test('generated code', () => {
    expect(create('amy', 'https://example.com')).toStrictEqual({ status: 200, body: { code: 'l1' } });
  });
  test('custom alias', () => {
    expect(create('amy', 'https://example.com', 'my-link')).toStrictEqual({ status: 200, body: { code: 'my-link' } });
  });
  test('missing owner header -> 400', () => {
    const r = create(undefined, 'https://example.com');
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_OWNER'));
  });
  test('invalid url -> 400', () => {
    const r = create('amy', 'example.com');
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_URL'));
  });
  test('invalid alias -> 400', () => {
    const r = create('amy', 'https://example.com', 'AB');
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_ALIAS'));
  });
  test('alias taken -> 409', () => {
    create('amy', 'https://example.com', 'taken');
    const r = create('bob', 'https://other.com', 'taken');
    expect(r.status).toBe(409);
    expect(r.body).toStrictEqual(error('ALIAS_TAKEN'));
  });
});

describe('GET /link/:code', () => {
  test('returns the url and counts clicks', () => {
    create('amy', 'https://example.com', 'abc');
    expect(follow('abc')).toStrictEqual({ status: 200, body: { url: 'https://example.com', clicks: 1 } });
    expect(follow('abc').body.clicks).toBe(2);
  });
  test('unknown code -> 404', () => {
    const r = follow('nope');
    expect(r.status).toBe(404);
    expect(r.body).toStrictEqual(error('LINK_NOT_FOUND'));
  });
});

describe('DELETE /link/:code', () => {
  beforeEach(() => {
    create('amy', 'https://example.com', 'abc');
  });
  test('owner deletes', () => {
    expect(remove('amy', 'abc')).toStrictEqual({ status: 200, body: {} });
    expect(follow('abc').status).toBe(404);
  });
  test('missing owner -> 400', () => {
    expect(remove(undefined, 'abc').status).toBe(400);
  });
  test('unknown link -> 404', () => {
    expect(remove('amy', 'zzz').status).toBe(404);
  });
  test('someone else -> 403', () => {
    const r = remove('bob', 'abc');
    expect(r.status).toBe(403);
    expect(r.body).toStrictEqual(error('FORBIDDEN'));
  });
});

describe('GET /links', () => {
  beforeEach(() => {
    create('amy', 'https://a.com', 'bbb');
    create('amy', 'https://b.com', 'aaa');
    create('bob', 'https://d.com', 'ddd');
    follow('bbb');
  });
  test('default sort by code', () => {
    const r = list('amy');
    expect(r.status).toBe(200);
    expect(r.body.links.map((l: { code: string }) => l.code)).toStrictEqual(['aaa', 'bbb']);
  });
  test('sort by clicks', () => {
    expect(list('amy', 'clicks').body.links.map((l: { code: string }) => l.code)).toStrictEqual(['bbb', 'aaa']);
  });
  test('missing owner -> 400', () => {
    const r = list(undefined);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_OWNER'));
  });
  test('invalid sort -> 400', () => {
    const r = list('amy', 'newest');
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_SORT'));
  });
});
