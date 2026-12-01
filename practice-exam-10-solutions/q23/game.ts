import { Board, Player, emptyBoard, winningLines } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Works out the state of a board:
 *  - 'X' or 'O' if that player has three in a line (see `winningLines`)
 *  - 'draw' if nobody has won and every cell is filled
 *  - null if nobody has won and the game can continue
 */
export function winner(board: Board): Player | 'draw' | null {
  for (const line of winningLines) {
    const [first, second, third] = line.map(([row, col]) => board[row]![col]!);
    if (first !== null && first === second && second === third) {
      return first as Player;
    }
  }
  const full = board.every(row => row.every(cell => cell !== null));
  return full ? 'draw' : null;
}

/**
 * Places `player`'s mark on the board and returns the NEW board (the original must not change).
 * Throws an Error with the EXACT message below, checked in this order:
 *  - 'Game is over'          if `winner(board)` is not null
 *  - 'Cell out of range'     if row or col is not a whole number from 0 to 2
 *  - 'Cell already taken'    if that cell already has a mark
 */
export function applyMove(board: Board, row: number, col: number, player: Player): Board {
  if (winner(board) !== null) {
    throw new Error('Game is over');
  }
  const inRange = (n: number) => Number.isInteger(n) && n >= 0 && n <= 2;
  if (!inRange(row) || !inRange(col)) {
    throw new Error('Cell out of range');
  }
  if (board[row]![col] !== null) {
    throw new Error('Cell already taken');
  }

  const copy = board.map(r => [...r]);
  copy[row]![col] = player;
  return copy;
}

/**
 * Plays a whole game from an empty board. X moves first and the players then alternate.
 * Returns the final board, `result` (the value of `winner` for that board), and `played`
 * (the number of moves that were applied).
 * If a move is not allowed, stop there: the moves after it are not played, and the result also
 * has an `error` property holding the error message. When every move is fine there is NO `error` property.
 */
export function playGame(moves: [number, number][]): { board: Board, result: Player | 'draw' | null, played: number, error?: string } {
  let board = emptyBoard();
  let played = 0;
  let error: string | undefined;

  for (const [row, col] of moves) {
    const player: Player = played % 2 === 0 ? 'X' : 'O';
    try {
      board = applyMove(board, row, col, player);
      played += 1;
    } catch (e) {
      error = (e as Error).message;
      break;
    }
  }

  const outcome = { board, result: winner(board), played };
  return error === undefined ? outcome : { ...outcome, error };
}
