import { describe, test, expect, beforeEach } from 'vitest';
import { clear, register, login, createPoll, vote, getPoll, listPolls } from './polls.ts';

const e = (code: string) => expect.objectContaining({ error: code });
const tok = (name: string): string => (register(name, 'secret1') as { token: string }).token;

let amy: string;
let bob: string;

beforeEach(() => {
  clear();
  amy = tok('amy');
  bob = tok('bob');
});

describe('register() / login() (done for you)', () => {
  test('tokens are different for different users', () => {
    expect(amy).not.toBe(bob);
  });
  test('errors', () => {
    expect(register('amy', 'secret1')).toStrictEqual(e('USERNAME_TAKEN'));
    expect(register('a!', 'secret1')).toStrictEqual(e('INVALID_USERNAME'));
    expect(register('carl', '123')).toStrictEqual(e('INVALID_PASSWORD'));
    expect(login('amy', 'wrong')).toStrictEqual(e('INVALID_CREDENTIALS'));
    expect(login('nobody', 'secret1')).toStrictEqual(e('INVALID_CREDENTIALS'));
  });
  test('a login token works', () => {
    const t = (login('amy', 'secret1') as { token: string }).token;
    expect(createPoll(t, 'Q?', ['a', 'b'])).toStrictEqual({ pollId: 1 });
  });
});

describe('createPoll()', () => {
  test('poll ids start at 1 and go up', () => {
    expect(createPoll(amy, 'Best colour?', ['red', 'blue'])).toStrictEqual({ pollId: 1 });
    expect(createPoll(bob, 'Best pet?', ['cat', 'dog', 'fish'])).toStrictEqual({ pollId: 2 });
  });
  test.each([[undefined], ['not-a-token'], ['']])('invalid token %j', token => {
    expect(createPoll(token, 'Q?', ['a', 'b'])).toStrictEqual(e('INVALID_TOKEN'));
  });
  test.each([[''], ['x'.repeat(101)]])('invalid question', question => {
    expect(createPoll(amy, question, ['a', 'b'])).toStrictEqual(e('INVALID_QUESTION'));
  });
  test('question of 1 or 100 characters is fine', () => {
    expect(createPoll(amy, 'x', ['a', 'b'])).toStrictEqual({ pollId: 1 });
    expect(createPoll(amy, 'x'.repeat(100), ['a', 'b'])).toStrictEqual({ pollId: 2 });
  });
  test.each([
    [['only']],
    [[]],
    [['a', 'a']],
    [['a', '']],
    [['a', 'b', 'c', 'd', 'e', 'f', 'g']],
    [['a', 2 as unknown as string]],
  ])('invalid options %j', options => {
    expect(createPoll(amy, 'Q?', options)).toStrictEqual(e('INVALID_OPTIONS'));
  });
  test('options is not an array', () => {
    expect(createPoll(amy, 'Q?', 'ab' as unknown as string[])).toStrictEqual(e('INVALID_OPTIONS'));
  });
  test('2 and 6 options are fine', () => {
    expect(createPoll(amy, 'Q?', ['a', 'b'])).toStrictEqual({ pollId: 1 });
    expect(createPoll(amy, 'Q?', ['a', 'b', 'c', 'd', 'e', 'f'])).toStrictEqual({ pollId: 2 });
  });
  test('errors are checked in order: token, question, options', () => {
    expect(createPoll(undefined, '', [])).toStrictEqual(e('INVALID_TOKEN'));
    expect(createPoll(amy, '', [])).toStrictEqual(e('INVALID_QUESTION'));
  });
  test('the options array given is copied', () => {
    const options = ['a', 'b'];
    createPoll(amy, 'Q?', options);
    options.push('c');
    expect((getPoll(amy, 1) as { options: unknown[] }).options).toHaveLength(2);
  });
});

describe('vote()', () => {
  beforeEach(() => {
    createPoll(amy, 'Best colour?', ['red', 'blue']);
  });
  test('success', () => {
    expect(vote(amy, 1, 'red')).toStrictEqual({});
    expect(vote(bob, 1, 'blue')).toStrictEqual({});
  });
  test('invalid token', () => {
    expect(vote(undefined, 1, 'red')).toStrictEqual(e('INVALID_TOKEN'));
    expect(vote('nope', 1, 'red')).toStrictEqual(e('INVALID_TOKEN'));
  });
  test('poll not found', () => {
    expect(vote(amy, 2, 'red')).toStrictEqual(e('POLL_NOT_FOUND'));
    expect(vote(amy, 0, 'red')).toStrictEqual(e('POLL_NOT_FOUND'));
  });
  test('invalid option', () => {
    expect(vote(amy, 1, 'green')).toStrictEqual(e('INVALID_OPTION'));
    expect(vote(amy, 1, '')).toStrictEqual(e('INVALID_OPTION'));
  });
  test('already voted, even for a different option', () => {
    vote(amy, 1, 'red');
    expect(vote(amy, 1, 'red')).toStrictEqual(e('ALREADY_VOTED'));
    expect(vote(amy, 1, 'blue')).toStrictEqual(e('ALREADY_VOTED'));
  });
  test('a failed vote does not use up the vote', () => {
    vote(amy, 1, 'green');
    expect(vote(amy, 1, 'red')).toStrictEqual({});
  });
  test('the same user can vote in different polls', () => {
    createPoll(bob, 'Pet?', ['cat', 'dog']);
    expect(vote(amy, 1, 'red')).toStrictEqual({});
    expect(vote(amy, 2, 'cat')).toStrictEqual({});
  });
  test('errors are checked in order', () => {
    expect(vote(undefined, 9, 'zzz')).toStrictEqual(e('INVALID_TOKEN'));
    expect(vote(amy, 9, 'zzz')).toStrictEqual(e('POLL_NOT_FOUND'));
    vote(amy, 1, 'red');
    expect(vote(amy, 1, 'zzz')).toStrictEqual(e('INVALID_OPTION'));
  });
  test('two logins by the same user count as one voter', () => {
    vote(amy, 1, 'red');
    const again = (login('amy', 'secret1') as { token: string }).token;
    expect(vote(again, 1, 'blue')).toStrictEqual(e('ALREADY_VOTED'));
  });
});

describe('getPoll()', () => {
  beforeEach(() => {
    createPoll(amy, 'Best colour?', ['red', 'blue', 'green']);
  });
  test('no votes yet', () => {
    expect(getPoll(amy, 1)).toStrictEqual({
      question: 'Best colour?',
      options: [{ option: 'red', votes: 0 }, { option: 'blue', votes: 0 }, { option: 'green', votes: 0 }],
      yourVote: null,
    });
  });
  test('counts and yourVote', () => {
    const carl = tok('carl');
    vote(amy, 1, 'blue');
    vote(bob, 1, 'blue');
    vote(carl, 1, 'red');
    expect(getPoll(amy, 1)).toStrictEqual({
      question: 'Best colour?',
      options: [{ option: 'red', votes: 1 }, { option: 'blue', votes: 2 }, { option: 'green', votes: 0 }],
      yourVote: 'blue',
    });
    expect((getPoll(carl, 1) as { yourVote: string }).yourVote).toBe('red');
  });
  test('someone who has not voted sees null', () => {
    vote(amy, 1, 'red');
    expect((getPoll(bob, 1) as { yourVote: null }).yourVote).toBeNull();
  });
  test('errors', () => {
    expect(getPoll(undefined, 1)).toStrictEqual(e('INVALID_TOKEN'));
    expect(getPoll(amy, 2)).toStrictEqual(e('POLL_NOT_FOUND'));
    expect(getPoll(undefined, 2)).toStrictEqual(e('INVALID_TOKEN'));
  });
});

describe('listPolls()', () => {
  test('no polls', () => {
    expect(listPolls(amy, false)).toStrictEqual({ polls: [] });
  });
  test('all polls in order with total votes', () => {
    createPoll(amy, 'One?', ['a', 'b']);
    createPoll(bob, 'Two?', ['a', 'b']);
    vote(amy, 1, 'a');
    vote(bob, 1, 'b');
    expect(listPolls(bob, false)).toStrictEqual({
      polls: [{ pollId: 1, question: 'One?', totalVotes: 2 }, { pollId: 2, question: 'Two?', totalVotes: 0 }],
    });
  });
  test('only my polls', () => {
    createPoll(amy, 'One?', ['a', 'b']);
    createPoll(bob, 'Two?', ['a', 'b']);
    createPoll(amy, 'Three?', ['a', 'b']);
    expect(listPolls(amy, true)).toStrictEqual({
      polls: [{ pollId: 1, question: 'One?', totalVotes: 0 }, { pollId: 3, question: 'Three?', totalVotes: 0 }],
    });
    expect(listPolls(bob, true)).toStrictEqual({ polls: [{ pollId: 2, question: 'Two?', totalVotes: 0 }] });
  });
  test('invalid token', () => {
    expect(listPolls(undefined, false)).toStrictEqual(e('INVALID_TOKEN'));
    expect(listPolls('bad', true)).toStrictEqual(e('INVALID_TOKEN'));
  });
});
