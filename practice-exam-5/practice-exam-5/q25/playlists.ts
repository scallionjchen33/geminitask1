///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export interface Song {
  songId: number;
  title: string;
  artist: string;
  durationSec: number;
}

export interface Playlist {
  playlistId: number;
  name: string;
  owner: string;
  isPublic: boolean;
  songs: Song[];
  nextSongId: number;
}

export interface ErrorObject {
  error: string;
  message: string;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data
///////////////////////////////////////////////////////////////////////////////

const playlists: Playlist[] = [];
let nextPlaylistId = 1;

const err = (error: string, message: string): ErrorObject => ({ error, message });

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * @param userId - value of the `userid` header (undefined if the header was not sent)
 */
export function playlistCreate(
  userId: string | undefined, name: string, isPublic: boolean
): { playlistId: number } | ErrorObject {
  if (!userId) {
    return err('INVALID_USER', 'A userid header is required');
  }
  if (!name || name.length > 40) {
    return err('INVALID_NAME', 'Name must be 1-40 characters');
  }
  if (typeof isPublic !== 'boolean') {
    return err('INVALID_PUBLIC', 'isPublic must be a boolean');
  }
  if (playlists.find(p => p.owner === userId && p.name === name)) {
    return err('INVALID_PLAYLIST', `You already have a playlist named '${name}'`);
  }

  const playlistId = nextPlaylistId++;
  playlists.push({ playlistId, name, owner: userId, isPublic, songs: [], nextSongId: 1 });
  return { playlistId };
}

/**
 * Lists the playlists visible to the requester: every public playlist, plus the
 * requester's own private playlists. `owner` (exact match) and `isPublic`
 * ('true' | 'false') are optional filters.
 */
export function playlistList(
  userId?: string, owner?: string, isPublic?: string
): { playlists: { playlistId: number; name: string; owner: string; isPublic: boolean; songCount: number }[] } | ErrorObject {
  if (isPublic !== undefined && isPublic !== 'true' && isPublic !== 'false') {
    return err('INVALID_PUBLIC', "public must be 'true' or 'false'");
  }

  const result = playlists
    .filter(p => p.isPublic || p.owner === userId)
    .filter(p => owner === undefined || p.owner === owner)
    .filter(p => isPublic === undefined || p.isPublic === (isPublic === 'true'))
    .map(p => ({
      playlistId: p.playlistId,
      name: p.name,
      owner: p.owner,
      isPublic: p.isPublic,
      songCount: p.songs.length,
    }));
  return { playlists: result };
}

/**
 * Get one playlist with its songs. Private playlists can only be viewed by their owner.
 * @param userId - value of the `userid` header (may be undefined)
 */
export function playlistGet(
  userId: string | undefined, playlistId: number
): { playlistId: number; name: string; owner: string; isPublic: boolean; songs: Song[]; totalDurationSec: number } | ErrorObject {
  const playlist = playlists.find(a => a.playlistId === playlistId);
  if (!playlist) {
    return {error: 'INVALID_PLAYLIST_ID', message: '1'};
  }
  if (!playlist?.isPublic && playlist?.owner !== userId) {
    return {error: 'NOT_OWNER', message: '1'};
  }
  
  return {
    playlistId: playlist.playlistId,
    name: playlist.name,
    owner: playlist.owner,
    isPublic: playlist.isPublic,
    songs: playlist.songs,
    totalDurationSec: playlist.songs.reduce((a, c) => a + c.durationSec, 0),
  }
}

/**
 * Add a song to a playlist (owner only). songIds start at 1 within each playlist.
 */
export function songAdd(
  userId: string | undefined, playlistId: number, title: string, artist: string, durationSec: number
): { songId: number } | ErrorObject {
  if (!userId) {
    return {error: 'INVALID_USER', message:'1'};
  }
  const playlist = playlists.find(a => a.playlistId === playlistId);
  if (!playlist) {
    return {error: 'INVALID_PLAYLIST_ID', message: '1'};
  }
  if (playlist?.owner !== userId) {
    return {error: 'NOT_OWNER', message: '1'};
  }
  if (!title) {
    return {error: 'INVALID_TITLE', message: '1'};
  }
  if (!artist) {
    return {error: 'INVALID_ARTIST', message: '1'};
  }
  if (!Number.isInteger(durationSec) || (durationSec < 1 || durationSec > 1200)) {
    return {error: 'INVALID_DURATION', message: '1'};
  }
  playlist.songs.push({songId: playlist.nextSongId, title: title, artist: artist, durationSec: durationSec});
  playlist.nextSongId++;
  return { songId: playlist.nextSongId - 1 };
}
/*
 * Remove a song from a playlist (owner only).
 */
export function songRemove(
  userId: string | undefined, playlistId: number, songId: number
): Record<string, never> | ErrorObject {
  if (!userId) {
    return {error: 'INVALID_USER', message:'1'};
  }
  const playlist = playlists.find(a => a.playlistId === playlistId);
  if (!playlist) {
    return {error: 'INVALID_PLAYLIST_ID', message: '1'};
  }
  if (playlist?.owner !== userId) {
    return {error: 'NOT_OWNER', message: '1'};
  }
  if (!Number.isInteger(songId) || !playlist.songs.find(a => a.songId === songId)) {
    return {error: 'INVALID_SONG_ID', message: '1'};
  }
  playlist.songs.splice(playlist.songs.indexOf(playlist.songs.find(a => a.songId === songId) as Song), 1)
  return {};
}
//INVALID_USER, INVALID_PLAYLIST_ID, NOT_OWNER, INVALID_SONG_ID.
export function clear() {
  playlists.length = 0;
  nextPlaylistId = 1;
  return {};
}
