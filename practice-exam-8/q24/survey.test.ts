import { describe, test, expect } from 'vitest';
import { averageByQuestion, rankQuestions, distribution, Answer } from './survey';

const a = (respondent: string, question: string, rating: number): Answer => ({ respondent, question, rating });

const data: Answer[] = [
  a('amy', 'Lectures', 4), a('bob', 'Lectures', 5), a('cat', 'Lectures', 5),
  a('amy', 'Labs', 3), a('bob', 'Labs', 4),
  a('amy', 'Tutors', 1), a('bob', 'Tutors', 2), a('cat', 'Tutors', 2),
  a('amy', 'Exam', 5), a('bob', 'Exam', 4), a('cat', 'Exam', 5),
];

describe('averageByQuestion', () => {
  test('empty', () => {
    expect(averageByQuestion([])).toStrictEqual({});
  });
  test('rounds to 1 decimal place', () => {
    expect(averageByQuestion(data)).toStrictEqual({ Lectures: 4.7, Labs: 3.5, Tutors: 1.7, Exam: 4.7 });
  });
  test('exact averages stay exact', () => {
    expect(averageByQuestion([a('x', 'Q', 4), a('y', 'Q', 2)])).toStrictEqual({ Q: 3 });
  });
});

describe('rankQuestions', () => {
  test('empty', () => {
    expect(rankQuestions([])).toStrictEqual([]);
  });
  test('highest first, ties A-Z (on the rounded average)', () => {
    expect(rankQuestions(data)).toStrictEqual([
      { question: 'Exam', average: 4.7 },
      { question: 'Lectures', average: 4.7 },
      { question: 'Labs', average: 3.5 },
      { question: 'Tutors', average: 1.7 },
    ]);
  });
  test('averages that only tie after rounding are ordered by name', () => {
    // Alpha is 3.67 and Beta is 3.7: both round to 3.7, so A-Z decides (sorting on the unrounded value gets this wrong)
    const answers = [
      a('1', 'Alpha', 4), a('2', 'Alpha', 4), a('3', 'Alpha', 3),
      a('1', 'Beta', 4), a('2', 'Beta', 4), a('3', 'Beta', 4), a('4', 'Beta', 3), a('5', 'Beta', 3),
      a('6', 'Beta', 4), a('7', 'Beta', 4), a('8', 'Beta', 4), a('9', 'Beta', 4), a('10', 'Beta', 3),
    ];
    expect(rankQuestions(answers).map(r => r.question)).toStrictEqual(['Alpha', 'Beta']);
  });
});

describe('distribution', () => {
  test('counts each rating', () => {
    expect(distribution(data, 'Lectures')).toStrictEqual([0, 0, 0, 1, 2]);
    expect(distribution(data, 'Tutors')).toStrictEqual([1, 2, 0, 0, 0]);
  });
  test('unknown question', () => {
    expect(distribution(data, 'Parking')).toStrictEqual([0, 0, 0, 0, 0]);
  });
  test('invalid ratings are ignored', () => {
    const bad = [a('x', 'Q', 0), a('y', 'Q', 6), a('z', 'Q', 2.5), a('w', 'Q', 3), a('v', 'Q', -1)];
    expect(distribution(bad, 'Q')).toStrictEqual([0, 0, 1, 0, 0]);
  });
});
