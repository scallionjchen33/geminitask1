import { describe, test, expect } from 'vitest';
import { Match, buildTable, topAttack } from './league';

const played = (home: string, homeGoals: number, awayGoals: number, away: string): Match =>
  ({ home, away, homeGoals, awayGoals, played: true });
const unplayed = (home: string, away: string): Match =>
  ({ home, away, homeGoals: 9, awayGoals: 9, played: false });

describe('buildTable', () => {
  test('no matches', () => {
    expect(buildTable([])).toStrictEqual([]);
  });

  test('a single win', () => {
    expect(buildTable([played('A', 2, 0, 'B')])).toStrictEqual([
      { team: 'A', played: 1, won: 1, drawn: 0, lost: 0, goalsFor: 2, goalsAgainst: 0, points: 3 },
      { team: 'B', played: 1, won: 0, drawn: 0, lost: 1, goalsFor: 0, goalsAgainst: 2, points: 0 },
    ]);
  });

  test('a single draw', () => {
    expect(buildTable([played('B', 1, 1, 'A')])).toStrictEqual([
      { team: 'A', played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 1, goalsAgainst: 1, points: 1 },
      { team: 'B', played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 1, goalsAgainst: 1, points: 1 },
    ]);
  });

  test('a small league', () => {
    const table = buildTable([
      played('Sharks', 2, 1, 'Eels'),
      played('Eels', 0, 0, 'Roosters'),
      played('Sharks', 1, 3, 'Roosters'),
    ]);
    expect(table.map(r => [r.team, r.played, r.won, r.drawn, r.lost, r.goalsFor, r.goalsAgainst, r.points])).toStrictEqual([
      ['Roosters', 2, 1, 1, 0, 3, 1, 4],
      ['Sharks', 2, 1, 0, 1, 3, 4, 3],
      ['Eels', 2, 0, 1, 1, 1, 2, 1],
    ]);
  });

  test('unplayed matches are ignored completely (their teams do not appear)', () => {
    const table = buildTable([played('A', 1, 0, 'B'), unplayed('C', 'D'), unplayed('A', 'B')]);
    expect(table.map(r => r.team)).toStrictEqual(['A', 'B']);
    expect(table[0]?.played).toBe(1);
  });

  test('ties on points are broken by goal difference', () => {
    const table = buildTable([played('P', 3, 0, 'Q'), played('R', 1, 0, 'S')]);
    expect(table.map(r => r.team)).toStrictEqual(['P', 'R', 'S', 'Q']);
    expect(table.map(r => r.points)).toStrictEqual([3, 3, 0, 0]);
  });

  test('ties on points and goal difference are broken by team name A-Z', () => {
    const table = buildTable([played('X', 1, 1, 'Y'), played('Z', 2, 2, 'W')]);
    expect(table.map(r => r.team)).toStrictEqual(['W', 'X', 'Y', 'Z']);
  });

  test('goal difference is more important than goals scored', () => {
    // U scores more goals (5) but V has the better goal difference (+2 vs +1)
    const table = buildTable([played('U', 5, 4, 'T'), played('V', 2, 0, 'W')]);
    expect(table.map(r => r.team)).toStrictEqual(['V', 'U', 'T', 'W']);
  });

  test('does not modify the input', () => {
    const input = [played('A', 1, 0, 'B')];
    buildTable(input);
    expect(input).toStrictEqual([played('A', 1, 0, 'B')]);
  });
});

describe('topAttack', () => {
  test('no matches played', () => {
    expect(topAttack([])).toBeUndefined();
    expect(topAttack([unplayed('A', 'B')])).toBeUndefined();
  });

  test('team with the most goals scored', () => {
    expect(topAttack([played('A', 1, 0, 'B'), played('C', 5, 3, 'A')])).toBe('C');
  });

  test('goals are added across home and away matches', () => {
    expect(topAttack([played('A', 1, 0, 'B'), played('B', 0, 2, 'A'), played('B', 2, 0, 'C')])).toBe('A');
  });

  test('ties go to the alphabetically first team', () => {
    expect(topAttack([
      played('Sharks', 2, 1, 'Eels'),
      played('Eels', 0, 0, 'Roosters'),
      played('Sharks', 1, 3, 'Roosters'),
    ])).toBe('Roosters');
  });

  test('unplayed matches do not count', () => {
    expect(topAttack([played('A', 1, 0, 'B'), unplayed('B', 'C')])).toBe('A');
  });
});
