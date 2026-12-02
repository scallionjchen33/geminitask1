// DO NOT MODIFY THE FUNCTION PROTOTYPES

export type Cell = 'X' | 'O' | '';
export type Result = 'X' | 'O' | 'draw' | 'ongoing';

/**
 * Swap the rows and columns of a rectangular grid: the item at row r, column c
 * moves to row c, column r. An empty grid stays empty. Do not modify the input.
 *
 * @param {number[][]} grid - A rectangular grid (every row has the same length)
 * @returns {number[][]} - The transposed grid
 *
 * @example
 * transpose([[1, 2, 3], [4, 5, 6]])  // => [[1, 4], [2, 5], [3, 6]]
 * transpose([[1], [2], [3]])         // => [[1, 2, 3]]
 * transpose([])                      // => []
 */
export function transpose(grid: number[][]): number[][] {
  const first = grid[0];
  if (first === undefined) {
    return [];
  }
  return first.map((_, c) => grid.map(row => row[c] as number));
}

/**
 * The values directly above, to the right of, below and to the left of a cell,
 * in that order. Neighbours that would be off the edge of the grid are left out.
 *
 * @param {number[][]} grid - A rectangular grid
 * @param {number} row - The row of the cell (0 is the top row)
 * @param {number} col - The column of the cell (0 is the left column)
 * @returns {number[]} - The values of the neighbours that exist
 *
 * @example
 * // grid:  1 2 3
 * //        4 5 6
 * //        7 8 9
 * neighbours(grid, 1, 1)  // => [2, 6, 8, 4]
 * neighbours(grid, 0, 0)  // => [4, 2]       (nothing above or to the left)
 * neighbours(grid, 2, 2)  // => [6, 8]
 */
export function neighbours(grid: number[][], row: number, col: number): number[] {
  const spots: [number, number][] = [[row - 1, col], [row, col + 1], [row + 1, col], [row, col - 1]];
  const result: number[] = [];
  for (const [r, c] of spots) {
    const value = grid[r]?.[c];
    if (value !== undefined) {
      result.push(value);
    }
  }
  return result;
}

/**
 * The state of a 3x3 noughts and crosses (tic-tac-toe) board. Each cell is 'X', 'O' or '' (empty).
 * A player wins by filling a whole row, column or diagonal. The result is:
 *   'X' or 'O'  - that player has a winning line
 *   'ongoing'   - nobody has won and there is still an empty cell
 *   'draw'      - nobody has won and the board is full
 * You may assume at most one player has a winning line.
 *
 * @param {Cell[][]} board - A 3x3 board
 * @returns {'X' | 'O' | 'draw' | 'ongoing'} - The result
 *
 * @example
 * boardResult([['X', 'X', 'X'], ['O', 'O', ''], ['', '', '']])    // => 'X'
 * boardResult([['X', 'O', ''], ['O', 'X', ''], ['', '', 'X']])    // => 'X'  (diagonal)
 * boardResult([['X', 'O', 'X'], ['X', 'O', 'O'], ['O', 'X', 'X']]) // => 'draw'
 */
export function boardResult(board: Cell[][]): Result {
  const lines: [number, number][][] = [];
  for (let i = 0; i < 3; i++) {
    lines.push([[i, 0], [i, 1], [i, 2]]);
    lines.push([[0, i], [1, i], [2, i]]);
  }
  lines.push([[0, 0], [1, 1], [2, 2]]);
  lines.push([[0, 2], [1, 1], [2, 0]]);

  for (const line of lines) {
    const [a, b, c] = line.map(([r, col]) => board[r]?.[col]);
    if (a !== '' && a !== undefined && a === b && b === c) {
      return a;
    }
  }
  const full = board.every(row => row.every(cell => cell !== ''));
  return full ? 'draw' : 'ongoing';
}
