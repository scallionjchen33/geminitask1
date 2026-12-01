export type Genre = 'rock' | 'pop' | 'jazz';

export interface Track {
  title: string;
  artist: string;
  seconds: number;
  genre?: Genre;
}
