import { describe, test, expect, beforeEach } from 'vitest';
import request from 'sync-request-curl';
import config from './config.json' with { type: 'json' };

const SERVER_URL = `${config.url}:${config.port}`;

///////////////////////////////////////////////////////////////////////////////
// Request Helpers
///////////////////////////////////////////////////////////////////////////////

const wrap = (res: { statusCode: number | string, getJSON: () => any }) => ({
  status: res.statusCode as number,
  body: res.getJSON(),
});

const questions = [
  { text: '2 + 2?', options: ['3', '4', '5'], answer: 1 },
  { text: 'Capital of France?', options: ['Paris', 'Rome'], answer: 0 },
];

const clear = () => wrap(request('DELETE', SERVER_URL + '/clear'));

const create = (title: string, qs: unknown = questions) =>
  wrap(request('POST', SERVER_URL + '/quiz/create', { json: { title, questions: qs } }));

const get = (quizId: number) => wrap(request('GET', SERVER_URL + `/quiz/${quizId}`));

const attempt = (quizId: number, name: string, answers: unknown) =>
  wrap(request('POST', SERVER_URL + `/quiz/${quizId}/attempt`, { json: { name, answers } }));

const board = (quizId: number, limit?: number) =>
  wrap(request('GET', SERVER_URL + `/quiz/${quizId}/leaderboard`, { qs: limit === undefined ? {} : { limit } }));

const error = (code: string) => expect.objectContaining({ error: code });

beforeEach(() => {
  clear();
});

describe('DELETE /clear', () => {
  test('returns 200 {}', () => {
    expect(clear()).toStrictEqual({ status: 200, body: {} });
  });
});

describe('POST /quiz/create', () => {
  test('success', () => {
    expect(create('Maths')).toStrictEqual({ status: 200, body: { quizId: 1 } });
  });
  test('invalid title -> 400', () => {
    const r = create('');
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_TITLE'));
  });
  test('invalid questions -> 400', () => {
    const r = create('Maths', []);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_QUESTIONS'));
  });
});

describe('GET /quiz/:quizId', () => {
  test('hides the answers', () => {
    create('Maths');
    const r = get(1);
    expect(r.status).toBe(200);
    expect(r.body).toStrictEqual({
      quizId: 1,
      title: 'Maths',
      questions: [
        { text: '2 + 2?', options: ['3', '4', '5'] },
        { text: 'Capital of France?', options: ['Paris', 'Rome'] },
      ],
    });
  });
  test('unknown quiz -> 404', () => {
    const r = get(5);
    expect(r.status).toBe(404);
    expect(r.body).toStrictEqual(error('QUIZ_NOT_FOUND'));
  });
});

describe('POST /quiz/:quizId/attempt', () => {
  beforeEach(() => {
    create('Maths');
  });
  test('success', () => {
    expect(attempt(1, 'Amy', [1, 0])).toStrictEqual({ status: 200, body: { attemptId: 1, score: 2, total: 2 } });
  });
  test('unknown quiz -> 404', () => {
    expect(attempt(9, 'Amy', [1, 0]).status).toBe(404);
  });
  test('invalid name -> 400', () => {
    const r = attempt(1, '', [1, 0]);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_NAME'));
  });
  test('invalid answers -> 400', () => {
    const r = attempt(1, 'Amy', [1]);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_ANSWERS'));
  });
  test('second attempt by the same name -> 409', () => {
    attempt(1, 'Amy', [1, 0]);
    const r = attempt(1, 'Amy', [0, 0]);
    expect(r.status).toBe(409);
    expect(r.body).toStrictEqual(error('ATTEMPT_EXISTS'));
  });
});

describe('GET /quiz/:quizId/leaderboard', () => {
  beforeEach(() => {
    create('Maths');
    attempt(1, 'Amy', [1, 1]);
    attempt(1, 'Bob', [1, 0]);
    attempt(1, 'Cat', [0, 0]);
    attempt(1, 'Dan', [0, 1]);
  });
  test('default limit of 3', () => {
    expect(board(1)).toStrictEqual({
      status: 200,
      body: { entries: [{ name: 'Bob', score: 2 }, { name: 'Amy', score: 1 }, { name: 'Cat', score: 1 }] },
    });
  });
  test('with a limit', () => {
    expect(board(1, 1).body).toStrictEqual({ entries: [{ name: 'Bob', score: 2 }] });
  });
  test('unknown quiz -> 404', () => {
    expect(board(9).status).toBe(404);
  });
  test('invalid limit -> 400', () => {
    const r = board(1, 0);
    expect(r.status).toBe(400);
    expect(r.body).toStrictEqual(error('INVALID_LIMIT'));
  });
});
