import { describe, test, expect } from 'vitest';
import { parseResult, table, biggestWin } from './league';

describe('parseResult', () => {
  test('simple', () => {
    expect(parseResult('Lions 3-1 Tigers')).toStrictEqual({ home: 'Lions', away: 'Tigers', homeGoals: 3, awayGoals: 1 });
  });
  test('team names with spaces and multi-digit goals', () => {
    expect(parseResult('Red Stars 12-0 Blue Birds')).toStrictEqual({ home: 'Red Stars', away: 'Blue Birds', homeGoals: 12, awayGoals: 0 });
  });
  test.each([[''], ['Lions Tigers'], ['Lions 3-1'], ['3-1 Tigers'], ['Lions 3:1 Tigers'], ['Lions a-1 Tigers']])('invalid %j', line => {
    expect(() => parseResult(line)).toThrow(`Invalid result: '${line}'`);
  });
});

describe('table', () => {
  test('no results', () => {
    expect(table([])).toStrictEqual([]);
  });
  test('points, goals and ordering by goal difference', () => {
    expect(table(['Lions 3-1 Tigers', 'Tigers 2-2 Bears', 'Bears 0-1 Lions'])).toStrictEqual([
      { team: 'Lions', played: 2, won: 2, drawn: 0, lost: 0, goalsFor: 4, goalsAgainst: 1, points: 6 },
      { team: 'Bears', played: 2, won: 0, drawn: 1, lost: 1, goalsFor: 2, goalsAgainst: 3, points: 1 },
      { team: 'Tigers', played: 2, won: 0, drawn: 1, lost: 1, goalsFor: 3, goalsAgainst: 5, points: 1 },
    ]);
  });
  test('goals scored breaks a tie on points and goal difference', () => {
    const rows = table(['A 2-1 X', 'B 3-2 Y']);
    expect(rows.map(r => r.team)).toStrictEqual(['B', 'A', 'Y', 'X']);
  });
  test('team name breaks a complete tie', () => {
    const rows = table(['D 1-0 W', 'C 1-0 Z']);
    expect(rows.map(r => r.team)).toStrictEqual(['C', 'D', 'W', 'Z']);
  });
  test('a team can be both home and away', () => {
    const rows = table(['A 1-0 B', 'B 1-0 A']);
    expect(rows[0]).toStrictEqual({ team: 'A', played: 2, won: 1, drawn: 0, lost: 1, goalsFor: 1, goalsAgainst: 1, points: 3 });
  });
  test('an invalid line throws', () => {
    expect(() => table(['A 1-0 B', 'nonsense'])).toThrow("Invalid result: 'nonsense'");
  });
});

describe('biggestWin', () => {
  test('finds the biggest margin (home or away)', () => {
    expect(biggestWin(['Lions 3-1 Tigers', 'Tigers 2-2 Bears', 'Bears 0-4 Lions'])).toBe('Bears 0-4 Lions');
  });
  test('first wins a tie', () => {
    expect(biggestWin(['A 2-0 B', 'C 0-2 D'])).toBe('A 2-0 B');
  });
  test('draws only, or nothing', () => {
    expect(biggestWin(['A 1-1 B'])).toBeUndefined();
    expect(biggestWin([])).toBeUndefined();
  });
  test('an invalid line throws', () => {
    expect(() => biggestWin(['bad'])).toThrow("Invalid result: 'bad'");
  });
});
