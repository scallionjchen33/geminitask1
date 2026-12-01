import { describe, test, expect, beforeEach } from 'vitest';
import { clear, createQuiz, getQuiz, attemptQuiz, leaderboard } from './quiz.ts';

const e = (code: string) => expect.objectContaining({ error: code });

const questions = [
  { text: '2 + 2?', options: ['3', '4', '5'], answer: 1 },
  { text: 'Capital of France?', options: ['Paris', 'Rome'], answer: 0 },
];

beforeEach(() => {
  clear();
});

describe('createQuiz', () => {
  test('success', () => {
    expect(createQuiz('Maths', questions)).toStrictEqual({ quizId: 1 });
    expect(createQuiz('Again', questions)).toStrictEqual({ quizId: 2 });
  });
  test.each([[''], [5 as unknown as string]])('invalid title %j', title => {
    expect(createQuiz(title, questions)).toStrictEqual(e('INVALID_TITLE'));
  });
  test.each([
    ['not an array', 'x'],
    ['empty list', []],
    ['empty text', [{ text: '', options: ['a', 'b'], answer: 0 }]],
    ['one option', [{ text: 'q', options: ['a'], answer: 0 }]],
    ['empty option', [{ text: 'q', options: ['a', ''], answer: 0 }]],
    ['answer too big', [{ text: 'q', options: ['a', 'b'], answer: 2 }]],
    ['negative answer', [{ text: 'q', options: ['a', 'b'], answer: -1 }]],
    ['fractional answer', [{ text: 'q', options: ['a', 'b'], answer: 0.5 }]],
    ['one bad question among good ones', [...questions, { text: 'q', options: ['a'], answer: 0 }]],
  ])('invalid questions: %s', (_name, qs) => {
    expect(createQuiz('T', qs as never)).toStrictEqual(e('INVALID_QUESTIONS'));
  });
  test('title is checked before questions', () => {
    expect(createQuiz('', [])).toStrictEqual(e('INVALID_TITLE'));
  });
});

describe('getQuiz', () => {
  test('does not reveal the answers', () => {
    createQuiz('Maths', questions);
    expect(getQuiz(1)).toStrictEqual({
      quizId: 1,
      title: 'Maths',
      questions: [
        { text: '2 + 2?', options: ['3', '4', '5'] },
        { text: 'Capital of France?', options: ['Paris', 'Rome'] },
      ],
    });
  });
  test('unknown quiz', () => {
    expect(getQuiz(7)).toStrictEqual(e('QUIZ_NOT_FOUND'));
  });
  test('later changes to the input do not affect the quiz', () => {
    const qs = [{ text: 'q', options: ['a', 'b'], answer: 0 }];
    createQuiz('T', qs);
    qs[0]!.options.push('c');
    expect((getQuiz(1) as { questions: { options: string[] }[] }).questions[0]!.options).toHaveLength(2);
  });
});

describe('attemptQuiz', () => {
  beforeEach(() => {
    createQuiz('Maths', questions);
  });
  test('scores the answers', () => {
    expect(attemptQuiz(1, 'Amy', [1, 0])).toStrictEqual({ attemptId: 1, score: 2, total: 2 });
    expect(attemptQuiz(1, 'Bob', [1, 1])).toStrictEqual({ attemptId: 2, score: 1, total: 2 });
    expect(attemptQuiz(1, 'Cat', [0, 1])).toStrictEqual({ attemptId: 3, score: 0, total: 2 });
  });
  test('unknown quiz', () => {
    expect(attemptQuiz(9, 'Amy', [1, 0])).toStrictEqual(e('QUIZ_NOT_FOUND'));
  });
  test.each([[''], [3 as unknown as string]])('invalid name %j', name => {
    expect(attemptQuiz(1, name, [1, 0])).toStrictEqual(e('INVALID_NAME'));
  });
  test.each([
    ['too few', [1]],
    ['too many', [1, 0, 0]],
    ['out of range', [1, 2]],
    ['negative', [-1, 0]],
    ['fractional', [1, 0.5]],
    ['not an array', 'x'],
  ])('invalid answers: %s', (_name, answers) => {
    expect(attemptQuiz(1, 'Amy', answers as never)).toStrictEqual(e('INVALID_ANSWERS'));
  });
  test('the same name cannot attempt twice, but names are case-sensitive and per quiz', () => {
    attemptQuiz(1, 'Amy', [1, 0]);
    expect(attemptQuiz(1, 'Amy', [0, 0])).toStrictEqual(e('ATTEMPT_EXISTS'));
    expect(attemptQuiz(1, 'amy', [0, 0])).toStrictEqual({ attemptId: 2, score: 1, total: 2 });
    createQuiz('Second', questions);
    expect(attemptQuiz(2, 'Amy', [1, 0])).toStrictEqual({ attemptId: 3, score: 2, total: 2 });
  });
  test('errors in order', () => {
    attemptQuiz(1, 'Amy', [1, 0]);
    expect(attemptQuiz(1, 'Amy', [9, 9])).toStrictEqual(e('INVALID_ANSWERS'));
    expect(attemptQuiz(1, '', [9, 9])).toStrictEqual(e('INVALID_NAME'));
  });
});

describe('leaderboard', () => {
  beforeEach(() => {
    createQuiz('Maths', questions);
    attemptQuiz(1, 'Amy', [1, 1]); // 1
    attemptQuiz(1, 'Bob', [1, 0]); // 2
    attemptQuiz(1, 'Cat', [1, 1]); // 1
    attemptQuiz(1, 'Dan', [0, 1]); // 0
    createQuiz('Other', questions);
    attemptQuiz(2, 'Zed', [1, 0]);
  });
  test('best first, ties by earlier attempt, default limit 3', () => {
    expect(leaderboard(1)).toStrictEqual({
      entries: [{ name: 'Bob', score: 2 }, { name: 'Amy', score: 1 }, { name: 'Cat', score: 1 }],
    });
  });
  test('custom limit', () => {
    expect(leaderboard(1, 1)).toStrictEqual({ entries: [{ name: 'Bob', score: 2 }] });
    expect((leaderboard(1, 10) as { entries: unknown[] }).entries).toHaveLength(4);
  });
  test('only this quiz', () => {
    expect(leaderboard(2)).toStrictEqual({ entries: [{ name: 'Zed', score: 2 }] });
  });
  test('a quiz with no attempts', () => {
    createQuiz('Empty', questions);
    expect(leaderboard(3)).toStrictEqual({ entries: [] });
  });
  test('unknown quiz', () => {
    expect(leaderboard(9)).toStrictEqual(e('QUIZ_NOT_FOUND'));
  });
  test.each([[0], [11], [1.5], [NaN]])('invalid limit %s', limit => {
    expect(leaderboard(1, limit)).toStrictEqual(e('INVALID_LIMIT'));
  });
  test('quiz is checked before limit', () => {
    expect(leaderboard(9, 0)).toStrictEqual(e('QUIZ_NOT_FOUND'));
  });
});
