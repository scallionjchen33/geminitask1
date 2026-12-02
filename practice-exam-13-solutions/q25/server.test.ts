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

// Only send the token header when a token is given
const hdr = (token?: string) => (token === undefined ? {} : { token });

const clear = () => wrap(request('DELETE', SERVER_URL + '/clear'));

const register = (username: string, password: string) =>
  wrap(request('POST', SERVER_URL + '/auth/register', { json: { username, password } }));

const login = (username: string, password: string) =>
  wrap(request('POST', SERVER_URL + '/auth/login', { json: { username, password } }));

const create = (token: string | undefined, question: string, options: unknown) =>
  wrap(request('POST', SERVER_URL + '/poll/create', { headers: hdr(token), json: { question, options } }));

const vote = (token: string | undefined, pollId: number, option: string) =>
  wrap(request('POST', SERVER_URL + `/poll/${pollId}/vote`, { headers: hdr(token), json: { option } }));

const get = (token: string | undefined, pollId: number) =>
  wrap(request('GET', SERVER_URL + `/poll/${pollId}`, { headers: hdr(token) }));

const list = (token: string | undefined, mine?: boolean) =>
  wrap(request('GET', SERVER_URL + '/polls', { headers: hdr(token), qs: mine === undefined ? {} : { mine } }));

const error = (code: string) => expect.objectContaining({ error: code });

let amy: string;
let bob: string;

beforeEach(() => {
  clear();
  amy = register('amy', 'secret1').body.token;
  bob = register('bob', 'secret1').body.token;
});

describe('auth routes (done for you)', () => {
  test('register errors', () => {
    expect(register('amy', 'secret1')).toStrictEqual({ status: 409, body: error('USERNAME_TAKEN') });
    expect(register('!', 'secret1')).toStrictEqual({ status: 400, body: error('INVALID_USERNAME') });
  });
  test('login', () => {
    expect(login('amy', 'secret1').status).toBe(200);
    expect(login('amy', 'nope')).toStrictEqual({ status: 401, body: error('INVALID_CREDENTIALS') });
  });
});

describe('POST /poll/create', () => {
  test('success', () => {
    expect(create(amy, 'Best colour?', ['red', 'blue'])).toStrictEqual({ status: 200, body: { pollId: 1 } });
    expect(create(bob, 'Best pet?', ['cat', 'dog'])).toStrictEqual({ status: 200, body: { pollId: 2 } });
  });
  test('missing token -> 401', () => {
    expect(create(undefined, 'Q?', ['a', 'b'])).toStrictEqual({ status: 401, body: error('INVALID_TOKEN') });
  });
  test('wrong token -> 401', () => {
    expect(create('nope', 'Q?', ['a', 'b']).status).toBe(401);
  });
  test('invalid question / options -> 400', () => {
    expect(create(amy, '', ['a', 'b'])).toStrictEqual({ status: 400, body: error('INVALID_QUESTION') });
    expect(create(amy, 'Q?', ['a'])).toStrictEqual({ status: 400, body: error('INVALID_OPTIONS') });
    expect(create(amy, 'Q?', 'ab')).toStrictEqual({ status: 400, body: error('INVALID_OPTIONS') });
  });
});

describe('POST /poll/{pollId}/vote', () => {
  beforeEach(() => {
    create(amy, 'Best colour?', ['red', 'blue']);
  });
  test('success', () => {
    expect(vote(amy, 1, 'red')).toStrictEqual({ status: 200, body: {} });
  });
  test('missing token -> 401', () => {
    expect(vote(undefined, 1, 'red')).toStrictEqual({ status: 401, body: error('INVALID_TOKEN') });
  });
  test('unknown poll -> 404', () => {
    expect(vote(amy, 7, 'red')).toStrictEqual({ status: 404, body: error('POLL_NOT_FOUND') });
  });
  test('unknown option -> 400', () => {
    expect(vote(amy, 1, 'green')).toStrictEqual({ status: 400, body: error('INVALID_OPTION') });
  });
  test('second vote -> 409', () => {
    vote(amy, 1, 'red');
    expect(vote(amy, 1, 'blue')).toStrictEqual({ status: 409, body: error('ALREADY_VOTED') });
  });
});

describe('GET /poll/{pollId}', () => {
  beforeEach(() => {
    create(amy, 'Best colour?', ['red', 'blue']);
  });
  test('results and yourVote', () => {
    vote(amy, 1, 'blue');
    vote(bob, 1, 'blue');
    expect(get(amy, 1)).toStrictEqual({
      status: 200,
      body: { question: 'Best colour?', options: [{ option: 'red', votes: 0 }, { option: 'blue', votes: 2 }], yourVote: 'blue' },
    });
  });
  test('not voted -> yourVote is null', () => {
    expect(get(bob, 1).body.yourVote).toBeNull();
  });
  test('errors', () => {
    expect(get(undefined, 1)).toStrictEqual({ status: 401, body: error('INVALID_TOKEN') });
    expect(get(amy, 5)).toStrictEqual({ status: 404, body: error('POLL_NOT_FOUND') });
  });
});

describe('GET /polls', () => {
  beforeEach(() => {
    create(amy, 'One?', ['a', 'b']);
    create(bob, 'Two?', ['a', 'b']);
    vote(bob, 1, 'a');
  });
  test('all polls', () => {
    expect(list(amy)).toStrictEqual({
      status: 200,
      body: { polls: [{ pollId: 1, question: 'One?', totalVotes: 1 }, { pollId: 2, question: 'Two?', totalVotes: 0 }] },
    });
    expect(list(amy, false).body.polls).toHaveLength(2);
  });
  test('mine=true', () => {
    expect(list(bob, true)).toStrictEqual({ status: 200, body: { polls: [{ pollId: 2, question: 'Two?', totalVotes: 0 }] } });
  });
  test('missing token -> 401', () => {
    expect(list(undefined)).toStrictEqual({ status: 401, body: error('INVALID_TOKEN') });
  });
});
