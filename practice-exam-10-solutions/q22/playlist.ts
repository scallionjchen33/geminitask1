import { Track, Genre } from './interface.ts';

const DEFAULT_GENRE = 'none';

/**
 * Add a track to the end of a playlist. The original array is not changed.
 * @param {Track[]} tracks - The current playlist
 * @param {Track} track - The track to add
 * @returns {Track[]} - A new playlist that includes the track
 */
export function addTrack(tracks: Track[], track: Track): Track[] {
  return [...tracks, track];
}

/**
 * Get the tracks of one genre. A track's genre is optional, and it is always
 * one of 'rock', 'pop' or 'jazz' when it is given.
 * @param {Track[]} tracks - The playlist
 * @param {'rock' | 'pop' | 'jazz'} genre - The genre to keep
 * @returns {Track[]} - The matching tracks, in order
 */
export function byGenre(tracks: Track[], genre: Genre): Track[] {
  return tracks.filter(t => t.genre === genre);
}

/**
 * Find the longest track. The first one wins a tie.
 * @param {Track[]} tracks - The playlist
 * @returns {Track | undefined} - The longest track, or undefined for an empty playlist
 */
export function longest(tracks: Track[]): Track | undefined {
  let best: Track | undefined = undefined;
  for (const t of tracks) {
    if (!best || t.seconds > best.seconds) {
      best = t;
    }
  }
  return best;
}

/**
 * Add up the length of every track.
 * @param {Track[]} tracks - The playlist
 * @returns {number} - The total number of seconds
 */
export function totalSeconds(tracks: Track[]): number {
  let total = 0;
  for (const t of tracks) {
    total += t.seconds;
  }
  return total;
}

/**
 * Count the tracks in each genre. Tracks without a genre are counted under DEFAULT_GENRE.
 * @param {Track[]} tracks - The playlist
 * @returns {Record<string, number>} - Genre to number of tracks
 */
export function genreCounts(tracks: Track[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const t of tracks) {
    const key = t.genre ?? DEFAULT_GENRE;
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}
