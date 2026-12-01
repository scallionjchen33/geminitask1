///////////////////////////////////////////////////////////////////////////////
// Types and Constants
///////////////////////////////////////////////////////////////////////////////

export type Player = 'X' | 'O';
export type Cell = Player | null;

// A 3x3 board. board[row][col] is the cell at that row and column (both 0, 1 or 2).
export type Board = Cell[][];

export const emptyBoard = (): Board => [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

// The 8 ways to win: every line is three [row, col] positions
export const winningLines: [number, number][][] = [
  [[0, 0], [0, 1], [0, 2]],
  [[1, 0], [1, 1], [1, 2]],
  [[2, 0], [2, 1], [2, 2]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 1], [1, 1], [2, 1]],
  [[0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 1], [2, 2]],
  [[0, 2], [1, 1], [2, 0]],
];
