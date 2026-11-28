import { Poll, ErrorObject } from './interface.ts';

let polls: Poll[] = [];

/**
 * Create a poll. Every option starts with 0 votes.
 * @param {string} question - The poll question (must not be empty)
 * @param {string[]} options - The options people can vote for (at least 2)
 * @returns {{ pollId: number } | { error: string }} - The new pollId on success,
 * or an error object if the question is empty or there are fewer than 2 options.
 */
export function createPoll(question: string, options: string[]): { pollId: number } | ErrorObject {
  if (question === '') {
    return { error: 'Question cannot be empty' };
  }
  if (options.length < 2) {
    return { error: 'A poll needs at least 2 options' };
  }
  const pollId = polls.length + 1;
  const votes: Record<string, number> = {};
  for (const option of options) {
    votes[option] = 0;
  }
  polls.push({ pollId: pollId, question: question, votes: votes });
  return { pollId: pollId };
}

/**
 * Cast one vote for an option.
 * @param {number} pollId - The id of the poll
 * @param {string} option - The option being voted for
 * @returns {{} | { error: string }} - An empty object on success, or an error object
 * if the poll does not exist or the option is not part of the poll.
 */
export function vote(pollId: number, option: string): Record<string, never> | ErrorObject {
  const poll = polls.find(p => p.pollId === pollId);
  if (!poll) {
    return { error: 'Invalid poll id' };
  }
  if (poll.votes[option] === undefined) {
    return { error: 'Invalid option' };
  }
  poll.votes[option] += 1;
  return {};
}

/**
 * Get the number of votes for every option of a poll.
 * @param {number} pollId - The id of the poll
 * @returns {Record<string, number> | undefined} - Votes per option, or undefined
 * if the poll does not exist.
 */
export function getResults(pollId: number): Record<string, number> | undefined {
  const poll = polls.find(p => p.pollId === pollId);
  return poll?.votes;
}

/**
 * Clear all polls
 * @returns {{}} - empty object
 */
export function clear(): Record<string, never> {
  polls = [];
  return {};
}
