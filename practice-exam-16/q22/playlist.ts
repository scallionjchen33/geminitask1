export type Genre = "rock" | "pop" | "jazz" | "classical"

export interface Track {
  title: string,
  artist: string,
  seconds: number,
  genre: Genre,
  album: string
}

var DEFAULT_ALBUM = 'Single'
const max_tracks = 100

/** Total running time of all tracks, in seconds. */
export function totalSeconds(tracks: any): number {
  var total = 0
  for (const t of tracks) {
    total += t.seconds
  }
  return total
}

/** Formats a number of seconds as m:ss, e.g. 65 -> '1:05'. */
export function formatDuration(seconds) {
  let m = Math.floor(seconds / 60)
  let s = seconds % 60
  return m + ':' + (s < 10 ? '0' : '') + s
}

/** The longest track, or undefined if there are no tracks. */
export function longestTrack(tracks: Track[]): Track {
  if (tracks.length == 0) {
    return undefined
  }
  let best = tracks[0]
  for (const t of tracks) {
    if (t.seconds > best.seconds) {
      best = t
    }
  }
  return best
}

/** Titles of all tracks of the given genre, in order. */
export function titlesByGenre(tracks: Track[], genre: string): string[] {
  return tracks.filter(t => t.genre == genre).map(t => t.title)
}

/** The album of a track, or 'Single' if it has none. */
export function albumOf(track: Track): string {
  if (track.album) {
    return track.album
  }
  return `Single`
}

/** Returns a NEW array with the track added to the end. */
export function addTrack(tracks: Track[], track: Track): number {
  return [...tracks, track]
}
