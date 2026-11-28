import { describe, test, expect, beforeEach } from 'vitest';
import {
  playlistCreate, playlistList, playlistGet, songAdd, songRemove, clear,
} from './playlists.ts';

const err = (code: string) => ({ error: code, message: expect.any(String) });
const create = (user = 'ana', name = 'Chill', isPublic = true) => playlistCreate(user, name, isPublic);
const idOf = (r: object) => (r as { playlistId: number }).playlistId;
const names = (r: object) => (r as { playlists: { name: string }[] }).playlists.map(p => p.name);

beforeEach(() => {
  clear();
});

describe('playlistCreate', () => {
  test('success > incrementing ids', () => {
    expect(create()).toStrictEqual({ playlistId: 1 });
    expect(create('ana', 'Focus')).toStrictEqual({ playlistId: 2 });
  });
  test('error > missing user', () => {
    expect(playlistCreate(undefined, 'x', true)).toStrictEqual(err('INVALID_USER'));
    expect(playlistCreate('', 'x', true)).toStrictEqual(err('INVALID_USER'));
  });
  test.each(['', 'x'.repeat(41)])('error > name "%s"', (name) => {
    expect(playlistCreate('ana', name, true)).toStrictEqual(err('INVALID_NAME'));
  });
  test('error > isPublic must be a boolean', () => {
    expect(playlistCreate('ana', 'x', 'yes' as unknown as boolean)).toStrictEqual(err('INVALID_PUBLIC'));
  });
  test('error > duplicate name for the same user only', () => {
    create('ana', 'Chill');
    expect(create('ana', 'Chill')).toStrictEqual(err('INVALID_PLAYLIST'));
    expect(create('ben', 'Chill')).toStrictEqual({ playlistId: 2 });
  });
});

describe('playlistList', () => {
  beforeEach(() => {
    create('ana', 'Ana public', true);
    create('ana', 'Ana private', false);
    create('ben', 'Ben public', true);
    create('ben', 'Ben private', false);
  });

  test('anonymous sees only public playlists', () => {
    expect(names(playlistList())).toStrictEqual(['Ana public', 'Ben public']);
  });
  test('a user also sees their own private playlists', () => {
    expect(names(playlistList('ana'))).toStrictEqual(['Ana public', 'Ana private', 'Ben public']);
  });
  test('owner filter', () => {
    expect(names(playlistList('ana', 'ben'))).toStrictEqual(['Ben public']);
  });
  test('public filter', () => {
    expect(names(playlistList('ana', undefined, 'false'))).toStrictEqual(['Ana private']);
    expect(names(playlistList('ana', undefined, 'true'))).toStrictEqual(['Ana public', 'Ben public']);
  });
  test('song count is reported', () => {
    songAdd('ana', 1, 'Song', 'Band', 100);
    expect((playlistList() as { playlists: { songCount: number }[] }).playlists[0]?.songCount).toBe(1);
  });
  test('error > invalid public filter', () => {
    expect(playlistList('ana', undefined, 'maybe')).toStrictEqual(err('INVALID_PUBLIC'));
  });
});

describe('songAdd', () => {
  let id: number;
  beforeEach(() => {
    id = idOf(create('ana', 'Chill', true));
  });

  test('success > songIds start at 1 per playlist', () => {
    const other = idOf(create('ana', 'Other', true));
    expect(songAdd('ana', id, 'A', 'Band', 100)).toStrictEqual({ songId: 1 });
    expect(songAdd('ana', id, 'B', 'Band', 100)).toStrictEqual({ songId: 2 });
    expect(songAdd('ana', other, 'C', 'Band', 100)).toStrictEqual({ songId: 1 });
  });
  test('error > no user (401 code)', () => {
    expect(songAdd(undefined, id, 'A', 'B', 10)).toStrictEqual(err('INVALID_USER'));
  });
  test('error > unknown playlist', () => {
    expect(songAdd('ana', id + 1, 'A', 'B', 10)).toStrictEqual(err('INVALID_PLAYLIST_ID'));
  });
  test('error > only the owner can add', () => {
    expect(songAdd('ben', id, 'A', 'B', 10)).toStrictEqual(err('NOT_OWNER'));
  });
  test('error > validation', () => {
    expect(songAdd('ana', id, '', 'B', 10)).toStrictEqual(err('INVALID_TITLE'));
    expect(songAdd('ana', id, 'A', '', 10)).toStrictEqual(err('INVALID_ARTIST'));
    expect(songAdd('ana', id, 'A', 'B', 0)).toStrictEqual(err('INVALID_DURATION'));
    expect(songAdd('ana', id, 'A', 'B', 1201)).toStrictEqual(err('INVALID_DURATION'));
    expect(songAdd('ana', id, 'A', 'B', 2.5)).toStrictEqual(err('INVALID_DURATION'));
  });
  test('error order > user, playlist, owner come before field validation', () => {
    expect(songAdd('ben', id, '', '', 0)).toStrictEqual(err('NOT_OWNER'));
    expect(songAdd('ana', 99, '', '', 0)).toStrictEqual(err('INVALID_PLAYLIST_ID'));
  });
  test('boundary durations are valid', () => {
    expect(songAdd('ana', id, 'A', 'B', 1)).toStrictEqual({ songId: 1 });
    expect(songAdd('ana', id, 'A', 'B', 1200)).toStrictEqual({ songId: 2 });
  });
});

describe('playlistGet', () => {
  test('public playlist with songs and total duration', () => {
    const id = idOf(create('ana', 'Chill', true));
    songAdd('ana', id, 'A', 'Band', 100);
    songAdd('ana', id, 'B', 'Band', 150);
    expect(playlistGet(undefined, id)).toStrictEqual({
      playlistId: id, name: 'Chill', owner: 'ana', isPublic: true,
      songs: [
        { songId: 1, title: 'A', artist: 'Band', durationSec: 100 },
        { songId: 2, title: 'B', artist: 'Band', durationSec: 150 },
      ],
      totalDurationSec: 250,
    });
  });
  test('empty playlist has a total of 0', () => {
    const id = idOf(create());
    expect((playlistGet('ana', id) as { totalDurationSec: number }).totalDurationSec).toBe(0);
  });
  test('private playlist only visible to its owner', () => {
    const id = idOf(create('ana', 'Secret', false));
    expect(playlistGet('ana', id)).toMatchObject({ name: 'Secret' });
    expect(playlistGet('ben', id)).toStrictEqual(err('NOT_OWNER'));
    expect(playlistGet(undefined, id)).toStrictEqual(err('NOT_OWNER'));
  });
  test('error > unknown playlist', () => {
    expect(playlistGet('ana', 5)).toStrictEqual(err('INVALID_PLAYLIST_ID'));
  });
});

describe('songRemove', () => {
  let id: number;
  beforeEach(() => {
    id = idOf(create('ana', 'Chill', true));
    songAdd('ana', id, 'A', 'Band', 100);
    songAdd('ana', id, 'B', 'Band', 150);
  });

  test('success', () => {
    expect(songRemove('ana', id, 1)).toStrictEqual({});
    expect((playlistGet('ana', id) as { songs: { title: string }[] }).songs.map(s => s.title)).toStrictEqual(['B']);
  });
  test('song ids are not reused after removal', () => {
    songRemove('ana', id, 2);
    expect(songAdd('ana', id, 'C', 'Band', 10)).toStrictEqual({ songId: 3 });
  });
  test('errors', () => {
    expect(songRemove(undefined, id, 1)).toStrictEqual(err('INVALID_USER'));
    expect(songRemove('ana', id + 1, 1)).toStrictEqual(err('INVALID_PLAYLIST_ID'));
    expect(songRemove('ben', id, 1)).toStrictEqual(err('NOT_OWNER'));
    expect(songRemove('ana', id, 99)).toStrictEqual(err('INVALID_SONG_ID'));
  });
  test('owner is checked before song id', () => {
    expect(songRemove('ben', id, 99)).toStrictEqual(err('NOT_OWNER'));
  });
});

describe('clear', () => {
  test('returns {} and empties data', () => {
    create();
    expect(clear()).toStrictEqual({});
    expect(playlistList()).toStrictEqual({ playlists: [] });
  });
});
