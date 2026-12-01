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
// TODO: complete me!
return null;
}

/**
 * Places `player`'s mark on the board and returns the NEW board (the original must not change).
 * Throws an Error with the EXACT message below, checked in this order:
 *  - 'Game is over'          if `winner(board)` is not null
 *  - 'Cell out of range'     if row or col is not a whole number from 0 to 2
 *  - 'Cell already taken'    if that cell already has a mark
 */
export function applyMove(board: Board, row: number, col: number, player: Player): Board {
// TODO: complete me!
return board;
}

/**
 * Plays a whole game from an empty board. X moves first and the players then alternate.
 * Returns the final board, `result` (the value of `winner` for that board), and `played`
 * (the number of moves that were applied).
 * If a move is not allowed, stop there: the moves after it are not played, and the result also
 * has an `error` property holding the error message. When every move is fine there is NO `error` property.
 */
export function playGame(moves: [number, number][]): { board: Board, result: Player | 'draw' | null, played: number, error?: string } {
// TODO: complete me!
return { board: emptyBoard(), result: null, played: 0 };
}
