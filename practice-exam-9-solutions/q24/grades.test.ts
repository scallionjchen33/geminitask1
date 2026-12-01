import { describe, test, expect } from 'vitest';
import { finalMark, gradeFor, rankStudents, Assessment } from './grades';

const as = (name: string, weight: number, mark: number, outOf: number, hurdle?: boolean): Assessment =>
  ({ name, weight, mark, outOf, hurdle });

describe('finalMark', () => {
  test('weighted sum', () => {
    expect(finalMark([as('lab', 40, 30, 40), as('exam', 60, 45, 100)])).toBe(57);
  });
  test('rounds to the nearest whole number', () => {
    expect(finalMark([as('a', 100, 66.6, 100)])).toBe(67);
    expect(finalMark([as('a', 100, 66.4, 100)])).toBe(66);
    expect(finalMark([as('a', 25, 1, 2), as('b', 75, 0, 10)])).toBe(13);
  });
  test('different outOf values', () => {
    expect(finalMark([as('a', 50, 5, 10), as('b', 50, 40, 80)])).toBe(50);
  });
  test('no assessments', () => {
    expect(finalMark([])).toBe(0);
  });
  test('hurdle failed and total passing is capped at 49', () => {
    expect(finalMark([as('proj', 60, 60, 60), as('exam', 40, 19, 40, true)])).toBe(49);
  });
  test('hurdle failed but total already below 50 is unchanged', () => {
    expect(finalMark([as('proj', 30, 30, 30), as('exam', 70, 20, 100, true)])).toBe(44);
  });
  test('hurdle exactly 50% passes', () => {
    expect(finalMark([as('proj', 60, 60, 60), as('exam', 40, 20, 40, true)])).toBe(80);
  });
  test('a non-hurdle assessment below 50% is fine', () => {
    expect(finalMark([as('proj', 50, 0, 10), as('exam', 50, 50, 50, true)])).toBe(50);
  });
  test.each([
    [as('a', 100, 5, 0)],
    [as('a', 100, 5, -10)],
    [as('a', 100, -1, 10)],
    [as('a', 100, 11, 10)],
  ])('invalid assessment %j', a => {
    expect(() => finalMark([a])).toThrow('Invalid assessment');
  });
});

describe('gradeFor', () => {
  test.each([
    [100, 'HD'], [85, 'HD'], [84, 'DN'], [75, 'DN'], [74, 'CR'], [65, 'CR'], [64, 'PS'], [50, 'PS'], [49, 'FL'], [0, 'FL'],
  ])('%d => %s', (mark, grade) => {
    expect(gradeFor(mark)).toBe(grade);
  });
});

describe('rankStudents', () => {
  const student = (name: string, mark: number) => ({ name, assessments: [as('all', 100, mark, 100)] });

  test('empty', () => {
    expect(rankStudents([])).toStrictEqual([]);
  });
  test('orders by mark then name and shares ranks', () => {
    const result = rankStudents([student('Zed', 70), student('Amy', 90), student('Bob', 70), student('Cat', 40)]);
    expect(result).toStrictEqual([
      { name: 'Amy', mark: 90, grade: 'HD', rank: 1 },
      { name: 'Bob', mark: 70, grade: 'CR', rank: 2 },
      { name: 'Zed', mark: 70, grade: 'CR', rank: 2 },
      { name: 'Cat', mark: 40, grade: 'FL', rank: 4 },
    ]);
  });
  test('uses the hurdle rule', () => {
    const s = { name: 'Hal', assessments: [as('proj', 60, 60, 60), as('exam', 40, 19, 40, true)] };
    expect(rankStudents([s])).toStrictEqual([{ name: 'Hal', mark: 49, grade: 'FL', rank: 1 }]);
  });
  test('an invalid assessment throws', () => {
    expect(() => rankStudents([{ name: 'X', assessments: [as('a', 100, 5, 0)] }])).toThrow('Invalid assessment');
  });
});
