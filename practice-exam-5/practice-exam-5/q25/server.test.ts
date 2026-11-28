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

const hdr = (userid?: string) => (userid === undefined ? {} : { userid });

function clear() {
  return wrap(request('DELETE', SERVER_URL + '/clear'));
}

function playlistCreate(userid: string | undefined, name: string, isPublic: unknown) {
  return wrap(request('POST', SERVER_URL + '/playlist/create', { headers: hdr(userid), json: { name, isPublic } as any }));
}

function playlistList(userid?: string, owner?: string, isPublic?: string) {
  return wrap(request('GET', SERVER_URL + '/playlist/list', { headers: hdr(userid), qs: { owner, public: isPublic } }));
}

function playlistGet(userid: string | undefined, playlistId: number) {
  return wrap(request('GET', SERVER_URL + `/playlist/${playlistId}`, { headers: hdr(userid) }));
}

function songAdd(userid: string | undefined, playlistId: number, title: string, artist: string, durationSec: number) {
  return wrap(request('POST', SERVER_URL + `/playlist/${playlistId}/song/add`, {
    headers: hdr(userid), json: { title, artist, durationSec },
  }));
}

function songRemove(userid: string | undefined, playlistId: number, songId: number) {
  return wrap(request('DELETE', SERVER_URL + `/playlist/${playlistId}/song/${songId}`, { headers: hdr(userid) }));
}

const err = (code: string) => ({ error: code, message: expect.any(String) });

beforeEach(() => {
  clear();
});

///////////////////////////////////////////////////////////////////////////////
// Tests
///////////////////////////////////////////////////////////////////////////////

describe('POST /playlist/create', () => {
  test('success', () => {
    expect(playlistCreate('ana', 'Chill', true)).toStrictEqual({ status: 200, body: { playlistId: 1 } });
  });
  test('error INVALID_USER is 401', () => {
    expect(playlistCreate(undefined, 'Chill', true)).toStrictEqual({ status: 401, body: err('INVALID_USER') });
  });
  test('error INVALID_NAME / INVALID_PUBLIC / INVALID_PLAYLIST are 400', () => {
    expect(playlistCreate('ana', '', true)).toStrictEqual({ status: 400, body: err('INVALID_NAME') });
    expect(playlistCreate('ana', 'x', 'yes')).toStrictEqual({ status: 400, body: err('INVALID_PUBLIC') });
    playlistCreate('ana', 'x', true);
    expect(playlistCreate('ana', 'x', false)).toStrictEqual({ status: 400, body: err('INVALID_PLAYLIST') });
  });
});

describe('GET /playlist/list', () => {
  beforeEach(() => {
    playlistCreate('ana', 'Ana public', true);
    playlistCreate('ana', 'Ana private', false);
    playlistCreate('ben', 'Ben public', true);
  });

  test('anonymous sees public only', () => {
    const { status, body } = playlistList();
    expect(status).toBe(200);
    expect(body.playlists.map((p: { name: string }) => p.name)).toStrictEqual(['Ana public', 'Ben public']);
  });
  test('user also sees own private; filters work', () => {
    expect(playlistList('ana').body.playlists).toHaveLength(3);
    expect(playlistList('ana', 'ana', 'false').body.playlists).toHaveLength(1);
  });
  test('error INVALID_PUBLIC', () => {
    expect(playlistList('ana', undefined, 'maybe')).toStrictEqual({ status: 400, body: err('INVALID_PUBLIC') });
  });
});

describe('GET /playlist/{playlistId}', () => {
  test('success with songs', () => {
    const id = playlistCreate('ana', 'Chill', true).body.playlistId;
    songAdd('ana', id, 'A', 'Band', 100);
    const { status, body } = playlistGet(undefined, id);
    expect(status).toBe(200);
    expect(body.totalDurationSec).toBe(100);
    expect(body.songs).toHaveLength(1);
  });
  test('error INVALID_PLAYLIST_ID is 400', () => {
    expect(playlistGet('ana', 9)).toStrictEqual({ status: 400, body: err('INVALID_PLAYLIST_ID') });
  });
  test('private playlist is 403 NOT_OWNER for others', () => {
    const id = playlistCreate('ana', 'Secret', false).body.playlistId;
    expect(playlistGet('ben', id)).toStrictEqual({ status: 403, body: err('NOT_OWNER') });
    expect(playlistGet('ana', id).status).toBe(200);
  });
});

describe('POST /playlist/{playlistId}/song/add', () => {
  let id: number;
  beforeEach(() => {
    id = playlistCreate('ana', 'Chill', true).body.playlistId;
  });

  test('success', () => {
    expect(songAdd('ana', id, 'A', 'Band', 100)).toStrictEqual({ status: 200, body: { songId: 1 } });
  });
  test('status codes for each error', () => {
    expect(songAdd(undefined, id, 'A', 'B', 10)).toStrictEqual({ status: 401, body: err('INVALID_USER') });
    expect(songAdd('ana', id + 1, 'A', 'B', 10)).toStrictEqual({ status: 400, body: err('INVALID_PLAYLIST_ID') });
    expect(songAdd('ben', id, 'A', 'B', 10)).toStrictEqual({ status: 403, body: err('NOT_OWNER') });
    expect(songAdd('ana', id, '', 'B', 10)).toStrictEqual({ status: 400, body: err('INVALID_TITLE') });
    expect(songAdd('ana', id, 'A', '', 10)).toStrictEqual({ status: 400, body: err('INVALID_ARTIST') });
    expect(songAdd('ana', id, 'A', 'B', 0)).toStrictEqual({ status: 400, body: err('INVALID_DURATION') });
  });
});

describe('DELETE /playlist/{playlistId}/song/{songId}', () => {
  let id: number;
  beforeEach(() => {
    id = playlistCreate('ana', 'Chill', true).body.playlistId;
    songAdd('ana', id, 'A', 'Band', 100);
  });

  test('success', () => {
    expect(songRemove('ana', id, 1)).toStrictEqual({ status: 200, body: {} });
    expect(playlistGet('ana', id).body.songs).toStrictEqual([]);
  });
  test('status codes for each error', () => {
    expect(songRemove(undefined, id, 1)).toStrictEqual({ status: 401, body: err('INVALID_USER') });
    expect(songRemove('ana', id + 1, 1)).toStrictEqual({ status: 400, body: err('INVALID_PLAYLIST_ID') });
    expect(songRemove('ben', id, 1)).toStrictEqual({ status: 403, body: err('NOT_OWNER') });
    expect(songRemove('ana', id, 5)).toStrictEqual({ status: 400, body: err('INVALID_SONG_ID') });
  });
});

describe('DELETE /clear', () => {
  test('returns {}', () => {
    playlistCreate('ana', 'Chill', true);
    expect(clear()).toStrictEqual({ status: 200, body: {} });
    expect(playlistList().body.playlists).toStrictEqual([]);
  });
});
