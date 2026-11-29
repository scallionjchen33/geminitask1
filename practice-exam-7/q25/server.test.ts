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

const hdr = (token?: string) => (token === undefined ? {} : { token });

function clear() {
  return wrap(request('DELETE', SERVER_URL + '/clear'));
}

function register(email: string, password: string) {
  return wrap(request('POST', SERVER_URL + '/auth/register', { json: { email, password } }));
}

function login(email: string, password: string) {
  return wrap(request('POST', SERVER_URL + '/auth/login', { json: { email, password } }));
}

function logout(token?: string) {
  return wrap(request('POST', SERVER_URL + '/auth/logout', { headers: hdr(token) }));
}

function getMe(token?: string) {
  return wrap(request('GET', SERVER_URL + '/me', { headers: hdr(token) }));
}

function changePassword(token: string | undefined, oldPassword: string, newPassword: string) {
  return wrap(request('PUT', SERVER_URL + '/me/password', { headers: hdr(token), json: { oldPassword, newPassword } }));
}

const err = (code: string) => ({ error: code, message: expect.any(String) });
const PASS = 'hunter2hunter2';

beforeEach(() => {
  clear();
});

///////////////////////////////////////////////////////////////////////////////
// Tests
///////////////////////////////////////////////////////////////////////////////

describe('POST /auth/register', () => {
  test('success', () => {
    expect(register('ana@uni.edu', PASS)).toStrictEqual({ status: 200, body: { userId: 1 } });
  });
  test('errors are 400', () => {
    expect(register('nope', PASS)).toStrictEqual({ status: 400, body: err('INVALID_EMAIL') });
    expect(register('ana@uni.edu', 'short')).toStrictEqual({ status: 400, body: err('INVALID_PASSWORD') });
    register('ana@uni.edu', PASS);
    expect(register('ANA@uni.edu', PASS)).toStrictEqual({ status: 400, body: err('EMAIL_TAKEN') });
  });
});

describe('POST /auth/login', () => {
  beforeEach(() => {
    register('ana@uni.edu', PASS);
  });
  test('success', () => {
    const { status, body } = login('ana@uni.edu', PASS);
    expect(status).toBe(200);
    expect(body).toStrictEqual({ token: expect.any(String) });
  });
  test('error INVALID_CREDENTIALS is 400', () => {
    expect(login('ana@uni.edu', 'wrongpass1')).toStrictEqual({ status: 400, body: err('INVALID_CREDENTIALS') });
    expect(login('nobody@uni.edu', PASS)).toStrictEqual({ status: 400, body: err('INVALID_CREDENTIALS') });
  });
});

describe('GET /me', () => {
  test('success', () => {
    register('ana@uni.edu', PASS);
    const token = login('ana@uni.edu', PASS).body.token;
    expect(getMe(token)).toStrictEqual({ status: 200, body: { userId: 1, email: 'ana@uni.edu' } });
  });
  test('error INVALID_TOKEN is 401', () => {
    expect(getMe()).toStrictEqual({ status: 401, body: err('INVALID_TOKEN') });
    expect(getMe('bad')).toStrictEqual({ status: 401, body: err('INVALID_TOKEN') });
  });
});

describe('POST /auth/logout', () => {
  test('success then the token is dead', () => {
    register('ana@uni.edu', PASS);
    const token = login('ana@uni.edu', PASS).body.token;
    expect(logout(token)).toStrictEqual({ status: 200, body: {} });
    expect(getMe(token).status).toBe(401);
    expect(logout(token)).toStrictEqual({ status: 401, body: err('INVALID_TOKEN') });
  });
  test('error without a token is 401', () => {
    expect(logout()).toStrictEqual({ status: 401, body: err('INVALID_TOKEN') });
  });
});

describe('PUT /me/password', () => {
  let token: string;
  beforeEach(() => {
    register('ana@uni.edu', PASS);
    token = login('ana@uni.edu', PASS).body.token;
  });

  test('success, and other sessions are logged out', () => {
    const other = login('ana@uni.edu', PASS).body.token;
    expect(changePassword(token, PASS, 'newpass123')).toStrictEqual({ status: 200, body: {} });
    expect(getMe(token).status).toBe(200);
    expect(getMe(other).status).toBe(401);
    expect(login('ana@uni.edu', 'newpass123').status).toBe(200);
  });
  test('status codes for each error', () => {
    expect(changePassword(undefined, PASS, 'newpass123')).toStrictEqual({ status: 401, body: err('INVALID_TOKEN') });
    expect(changePassword(token, 'wrongpass1', 'newpass123')).toStrictEqual({ status: 403, body: err('WRONG_PASSWORD') });
    expect(changePassword(token, PASS, 'short')).toStrictEqual({ status: 400, body: err('INVALID_PASSWORD') });
    expect(changePassword(token, PASS, PASS)).toStrictEqual({ status: 400, body: err('SAME_PASSWORD') });
  });
});

describe('DELETE /clear', () => {
  test('returns {} and logs everybody out', () => {
    register('ana@uni.edu', PASS);
    const token = login('ana@uni.edu', PASS).body.token;
    expect(clear()).toStrictEqual({ status: 200, body: {} });
    expect(getMe(token).status).toBe(401);
  });
});
