import { describe, test, expect } from 'vitest';
import { average, gradeFor, topStudent, namesWithGrade, emailOf, addMark } from './students.ts';

const amy = { zid: 'z1', name: 'Amy', marks: [80, 90], email: 'amy@example.com' };
const bob = { zid: 'z2', name: 'Bob', marks: [40, 50, 60] };
const cat = { zid: 'z3', name: 'Cat', marks: [] };
const dan = { zid: 'z4', name: 'Dan', marks: [85, 85] };

describe('average()', () => {
  test('mean of the marks', () => {
    expect(average(amy)).toBe(85);
    expect(average(bob)).toBe(50);
  });
  test('no marks', () => {
    expect(average(cat)).toBe(0);
  });
});

describe('gradeFor()', () => {
  test.each([
    [100, 'HD'], [85, 'HD'], [84, 'DN'], [75, 'DN'], [74, 'CR'], [65, 'CR'], [64, 'PS'], [50, 'PS'], [49, 'FL'], [0, 'FL'],
  ])('gradeFor(%d) => %s', (mark, grade) => {
    expect(gradeFor(mark)).toBe(grade);
  });
});

describe('topStudent()', () => {
  test('highest average', () => {
    expect(topStudent([bob, amy, cat])).toStrictEqual(amy);
  });
  test('first wins a tie', () => {
    expect(topStudent([amy, dan])).toStrictEqual(amy);
    expect(topStudent([dan, amy])).toStrictEqual(dan);
  });
  test('no students', () => {
    expect(topStudent([])).toBeUndefined();
  });
});

describe('namesWithGrade()', () => {
  test('filters by the grade of the average', () => {
    expect(namesWithGrade([amy, bob, cat, dan], 'HD')).toStrictEqual(['Amy', 'Dan']);
    expect(namesWithGrade([amy, bob, cat, dan], 'PS')).toStrictEqual(['Bob']);
    expect(namesWithGrade([amy, bob, cat, dan], 'FL')).toStrictEqual(['Cat']);
    expect(namesWithGrade([amy], 'CR')).toStrictEqual([]);
  });
});

describe('emailOf()', () => {
  test('uses the email when there is one', () => {
    expect(emailOf(amy)).toBe('amy@example.com');
  });
  test('otherwise builds one from the zid', () => {
    expect(emailOf(bob)).toBe('z2@unsw.edu.au');
  });
});

describe('addMark()', () => {
  test('adds a mark to a copy', () => {
    const updated = addMark(bob, 70);
    expect(updated.marks).toStrictEqual([40, 50, 60, 70]);
    expect(bob.marks).toStrictEqual([40, 50, 60]);
    expect(updated.name).toBe('Bob');
  });
});
