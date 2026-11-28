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
  const playlist = playlists.find(p => p.playlistId === playlistId);
  if (!playlist) {
    return err('INVALID_PLAYLIST_ID', `Playlist ${playlistId} does not exist`);
  }
  if (!playlist.isPublic && playlist.owner !== userId) {
    return err('NOT_OWNER', 'This playlist is private');
  }
  return {
    playlistId: playlist.playlistId,
    name: playlist.name,
    owner: playlist.owner,
    isPublic: playlist.isPublic,
    songs: playlist.songs.map(s => ({ ...s })),
    totalDurationSec: playlist.songs.reduce((sum, s) => sum + s.durationSec, 0),
  };
}

/**
 * Add a song to a playlist (owner only). songIds start at 1 within each playlist.
 */
export function songAdd(
  userId: string | undefined, playlistId: number, title: string, artist: string, durationSec: number
): { songId: number } | ErrorObject {
  if (!userId) {
    return err('INVALID_USER', 'A userid header is required');
  }
  const playlist = playlists.find(p => p.playlistId === playlistId);
  if (!playlist) {
    return err('INVALID_PLAYLIST_ID', `Playlist ${playlistId} does not exist`);
  }
  if (playlist.owner !== userId) {
    return err('NOT_OWNER', 'Only the owner can change this playlist');
  }
  if (!title) {
    return err('INVALID_TITLE', 'Title must not be empty');
  }
  if (!artist) {
    return err('INVALID_ARTIST', 'Artist must not be empty');
  }
  if (!Number.isInteger(durationSec) || durationSec < 1 || durationSec > 1200) {
    return err('INVALID_DURATION', 'Duration must be an integer between 1 and 1200');
  }

  const songId = playlist.nextSongId++;
  playlist.songs.push({ songId, title, artist, durationSec });
  return { songId };
}

/**
 * Remove a song from a playlist (owner only).
 */
export function songRemove(
  userId: string | undefined, playlistId: number, songId: number
): Record<string, never> | ErrorObject {
  if (!userId) {
    return err('INVALID_USER', 'A userid header is required');
  }
  const playlist = playlists.find(p => p.playlistId === playlistId);
  if (!playlist) {
    return err('INVALID_PLAYLIST_ID', `Playlist ${playlistId} does not exist`);
  }
  if (playlist.owner !== userId) {
    return err('NOT_OWNER', 'Only the owner can change this playlist');
  }
  const index = playlist.songs.findIndex(s => s.songId === songId);
  if (index === -1) {
    return err('INVALID_SONG_ID', `Song ${songId} does not exist`);
  }
  playlist.songs.splice(index, 1);
  return {};
}

export function clear() {
  playlists.length = 0;
  nextPlaylistId = 1;
  return {};
}
