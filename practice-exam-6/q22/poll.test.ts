import { describe, test, expect, beforeEach } from 'vitest';
import { createPoll, vote, getResults, clear } from './poll.ts';

beforeEach(() => {
  clear();
});

describe('createPoll()', () => {
  test('success > returns pollId', () => {
    expect(createPoll('Best language?', ['JS', 'TS'])).toStrictEqual({ pollId: expect.any(Number) });
  });

  test('error > empty question', () => {
    expect(createPoll('', ['JS', 'TS'])).toStrictEqual({ error: expect.any(String) });
  });

  test('error > fewer than 2 options', () => {
    expect(createPoll('Q?', ['only one'])).toStrictEqual({ error: expect.any(String) });
  });

  test('options start with 0 votes', () => {
    const { pollId } = createPoll('Q?', ['A', 'B']) as { pollId: number };
    expect(getResults(pollId)).toStrictEqual({ A: 0, B: 0 });
  });
});

describe('vote()', () => {
  let pollId: number;
  beforeEach(() => {
    pollId = (createPoll('Q?', ['A', 'B']) as { pollId: number }).pollId;
  });

  test('success > counts votes', () => {
    expect(vote(pollId, 'A')).toStrictEqual({});
    vote(pollId, 'A');
    vote(pollId, 'B');
    expect(getResults(pollId)).toStrictEqual({ A: 2, B: 1 });
  });

  test('error > invalid poll', () => {
    expect(vote(pollId + 1, 'A')).toStrictEqual({ error: expect.any(String) });
  });

  test('error > invalid option', () => {
    expect(vote(pollId, 'C')).toStrictEqual({ error: expect.any(String) });
  });
});

describe('getResults()', () => {
  test('undefined for an unknown poll', () => {
    expect(getResults(99)).toBeUndefined();
  });
});
