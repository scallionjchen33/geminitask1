import { describe, test, expect } from 'vitest';
import { transpose, neighbours, boardResult, Cell } from './grid';

describe('transpose()', () => {
  test.each([
    [[[1, 2, 3], [4, 5, 6]], [[1, 4], [2, 5], [3, 6]]],
    [[[1], [2], [3]], [[1, 2, 3]]],
    [[[1, 2], [3, 4]], [[1, 3], [2, 4]]],
    [[[7]], [[7]]],
    [[], []],
  ])('transpose(%j)', (grid, expected) => {
    expect(transpose(grid)).toStrictEqual(expected);
  });
  test('does not modify the input', () => {
    const grid = [[1, 2], [3, 4]];
    transpose(grid);
    expect(grid).toStrictEqual([[1, 2], [3, 4]]);
  });
  test('transposing twice gives the original', () => {
    const grid = [[1, 2, 3], [4, 5, 6]];
    expect(transpose(transpose(grid))).toStrictEqual(grid);
  });
});

describe('neighbours()', () => {
  const grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
  test.each([
    [1, 1, [2, 6, 8, 4]],
    [0, 0, [2, 4]],
    [0, 2, [6, 2]],
    [2, 2, [6, 8]],
    [2, 0, [4, 8]],
    [0, 1, [3, 5, 1]],
    [1, 0, [1, 5, 7]],
    [2, 1, [5, 9, 7]],
    [1, 2, [3, 9, 5]],
  ])('neighbours(grid, %d, %d)', (row, col, expected) => {
    expect(neighbours(grid, row, col)).toStrictEqual(expected);
  });
  test('a 1x1 grid has no neighbours', () => {
    expect(neighbours([[5]], 0, 0)).toStrictEqual([]);
  });
  test('works with zero values', () => {
    expect(neighbours([[0, 0], [0, 0]], 0, 0)).toStrictEqual([0, 0]);
  });
});

describe('boardResult()', () => {
  const b = (...rows: Cell[][]): Cell[][] => rows;
  test('winning rows', () => {
    expect(boardResult(b(['X', 'X', 'X'], ['O', 'O', ''], ['', '', '']))).toBe('X');
    expect(boardResult(b(['X', 'X', ''], ['O', 'O', 'O'], ['X', '', '']))).toBe('O');
    expect(boardResult(b(['X', '', 'O'], ['', 'X', ''], ['O', 'O', 'O']))).toBe('O');
  });
  test('winning columns', () => {
    expect(boardResult(b(['X', 'O', ''], ['X', 'O', ''], ['X', '', '']))).toBe('X');
    expect(boardResult(b(['X', 'O', ''], ['X', 'O', 'X'], ['', 'O', '']))).toBe('O');
    expect(boardResult(b(['', 'X', 'O'], ['X', '', 'O'], ['X', '', 'O']))).toBe('O');
  });
  test('winning diagonals', () => {
    expect(boardResult(b(['X', 'O', ''], ['O', 'X', ''], ['', '', 'X']))).toBe('X');
    expect(boardResult(b(['X', 'X', 'O'], ['', 'O', ''], ['O', '', 'X']))).toBe('O');
  });
  test('a full board with a win is not a draw', () => {
    expect(boardResult(b(['X', 'O', 'X'], ['O', 'X', 'O'], ['O', 'X', 'X']))).toBe('X');
  });
  test('ongoing', () => {
    expect(boardResult(b(['', '', ''], ['', '', ''], ['', '', '']))).toBe('ongoing');
    expect(boardResult(b(['X', 'O', 'X'], ['O', 'X', 'O'], ['O', 'X', '']))).toBe('ongoing');
    expect(boardResult(b(['X', 'X', ''], ['O', 'O', ''], ['', '', '']))).toBe('ongoing');
  });
  test('draw', () => {
    expect(boardResult(b(['X', 'O', 'X'], ['X', 'O', 'O'], ['O', 'X', 'X']))).toBe('draw');
  });
});
