import test from 'node:test';
import assert from 'node:assert/strict';
import { clear, createPoll, vote, getPoll, listPolls } from './polls.js';

test('poll creation validates and assigns increasing IDs', () => {
  clear();
  assert.deepEqual(createPoll('alice-token', 'Best tea?', ['Earl Grey', 'Green']), { pollId: 1 });
  assert.deepEqual(createPoll('bob-token', 'Best season?', ['Spring', 'Winter']), { pollId: 2 });
  assert.throws(() => createPoll('bad-token', 'Question?', ['A', 'B']), { message: 'INVALID_TOKEN' });
  assert.throws(() => createPoll('alice-token', '   ', ['A', 'B']), { message: 'INVALID_QUESTION' });
  assert.throws(() => createPoll('alice-token', 'Question?', ['A', 'A']), { message: 'INVALID_OPTIONS' });
});

test('votes validate in order and failed votes do not count', () => {
  clear();
  const { pollId } = createPoll('alice-token', 'Best tea?', ['Earl Grey', 'Green']);
  assert.throws(() => vote('bad-token', 999, 'Nope'), { message: 'INVALID_TOKEN' });
  assert.throws(() => vote('bob-token', 999, 'Nope'), { message: 'POLL_NOT_FOUND' });
  assert.throws(() => vote('bob-token', pollId, 'Nope'), { message: 'INVALID_OPTION' });
  vote('bob-token', pollId, 'Green');
  assert.throws(() => vote('bob-token', pollId, 'Earl Grey'), { message: 'ALREADY_VOTED' });
  assert.deepEqual(getPoll('alice-token', pollId), {
    question: 'Best tea?',
    options: [{ option: 'Earl Grey', votes: 0 }, { option: 'Green', votes: 1 }],
    yourVote: null,
  });
});

test('poll details and mine filter preserve creation order', () => {
  clear();
  const first = createPoll('alice-token', 'Q1', ['Yes', 'No']);
  createPoll('bob-token', 'Q2', ['Yes', 'No']);
  vote('bob-token', first.pollId, 'Yes');
  assert.equal(getPoll('bob-token', first.pollId).yourVote, 'Yes');
  assert.deepEqual(listPolls('alice-token', true).polls, [
    { pollId: 1, question: 'Q1', totalVotes: 1 },
  ]);
  assert.equal(listPolls('alice-token').polls.length, 2);
});
