import { describe, test, expect } from 'vitest';
import { winner, applyMove, playGame } from './game';
import { Board, emptyBoard } from './util';

const boardFrom = (rows: string[]): Board =>
  rows.map(r => r.split('').map(ch => (ch === '.' ? null : (ch as 'X' | 'O'))));

describe('winner', () => {
  test('empty board', () => {
    expect(winner(emptyBoard())).toBeNull();
  });
  test.each([
    [['XXX', 'OO.', '...'], 'X'],
    [['O..', 'XXX', 'O..'], 'X'],
    [['O..', 'O..', 'XXX'], 'X'],
    [['XO.', 'XO.', 'X..'], 'X'],
    [['.OX', '.OX', '..X'], 'X'],
    [['XO.', 'OX.', '..X'], 'X'],
    [['X.O', '.O.', 'O.X'], 'O'],
    [['XOX', 'OOX', 'XOX'], 'O'],
  ])('%j => %s', (rows, expected) => {
    expect(winner(boardFrom(rows))).toBe(expected);
  });
  test('game in progress', () => {
    expect(winner(boardFrom(['XO.', '.X.', '...']))).toBeNull();
  });
  test('draw', () => {
    expect(winner(boardFrom(['XOX', 'XOO', 'OXX']))).toBe('draw');
  });
  test('a full board with a winner is not a draw', () => {
    expect(winner(boardFrom(['XXX', 'OOX', 'OXO']))).toBe('X');
  });
});

describe('applyMove', () => {
  test('places the mark on a new board', () => {
    const before = emptyBoard();
    const after = applyMove(before, 1, 2, 'X');
    expect(after[1]![2]).toBe('X');
    expect(before).toStrictEqual(emptyBoard());
  });
  test.each([[-1, 0], [0, 3], [3, 3], [1.5, 0], [0, NaN]])('out of range (%s, %s)', (row, col) => {
    expect(() => applyMove(emptyBoard(), row, col, 'X')).toThrow('Cell out of range');
  });
  test('cell already taken', () => {
    expect(() => applyMove(boardFrom(['X..', '...', '...']), 0, 0, 'O')).toThrow('Cell already taken');
  });
  test('game is over', () => {
    expect(() => applyMove(boardFrom(['XXX', 'OO.', '...']), 2, 2, 'O')).toThrow('Game is over');
  });
  test('game over is reported before out of range', () => {
    expect(() => applyMove(boardFrom(['XXX', 'OO.', '...']), 9, 9, 'O')).toThrow('Game is over');
  });
  test('out of range is reported before taken', () => {
    expect(() => applyMove(boardFrom(['X..', '...', '...']), 0, 5, 'O')).toThrow('Cell out of range');
  });
});

describe('playGame', () => {
  test('no moves', () => {
    expect(playGame([])).toStrictEqual({ board: emptyBoard(), result: null, played: 0 });
  });
  test('X wins along the top row', () => {
    expect(playGame([[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]])).toStrictEqual({
      board: boardFrom(['XXX', 'OO.', '...']),
      result: 'X',
      played: 5,
    });
  });
  test('O can win', () => {
    expect(playGame([[0, 0], [1, 0], [0, 1], [1, 1], [2, 2], [1, 2]]).result).toBe('O');
  });
  test('a draw', () => {
    const result = playGame([[0, 0], [0, 1], [0, 2], [1, 1], [1, 0], [1, 2], [2, 1], [2, 0], [2, 2]]);
    expect(result).toStrictEqual({ board: boardFrom(['XOX', 'XOO', 'OXX']), result: 'draw', played: 9 });
  });
  test('stops at a move on a taken cell', () => {
    expect(playGame([[0, 0], [0, 0], [1, 1]])).toStrictEqual({
      board: boardFrom(['X..', '...', '...']),
      result: null,
      played: 1,
      error: 'Cell already taken',
    });
  });
  test('moves after the game is won are an error', () => {
    const result = playGame([[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [2, 2]]);
    expect(result.error).toBe('Game is over');
    expect(result.played).toBe(5);
    expect(result.result).toBe('X');
  });
  test('out of range move', () => {
    expect(playGame([[5, 5]])).toStrictEqual({ board: emptyBoard(), result: null, played: 0, error: 'Cell out of range' });
  });
});
