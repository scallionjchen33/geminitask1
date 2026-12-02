import { createHash, randomUUID } from 'crypto';

///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export interface ErrorObject {
  error: string;
  message: string;
}

interface User {
  userId: number;
  username: string;
  passwordHash: string;
}

export interface Poll {
  pollId: number;
  creatorId: number;
  question: string;
  options: string[];
  // who voted for what: userId -> the option they chose
  votes: Record<number, string>;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data and helpers (done for you)
///////////////////////////////////////////////////////////////////////////////

let users: User[] = [];
let polls: Poll[] = [];
// token -> userId
let sessions: Record<string, number> = {};

const err = (error: string, message: string): ErrorObject => ({ error, message });

const hash = (password: string): string => createHash('sha256').update(password).digest('hex');

// Returns the userId for a token, or undefined if the token is missing or not a real session
const userIdFor = (token: unknown): number | undefined => {
  if (typeof token !== 'string') {
    return undefined;
  }
  return sessions[token];
};

const findPoll = (pollId: number): Poll | undefined => polls.find(p => p.pollId === pollId);

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

export function clear(): Record<string, never> {
  users = [];
  polls = [];
  sessions = {};
  return {};
}

/**
 * Register a new user and log them in.
 * Errors: INVALID_USERNAME (not 3-20 letters/digits), INVALID_PASSWORD (shorter than 6 characters),
 * USERNAME_TAKEN.
 */
export function register(username: string, password: string): { token: string } | ErrorObject {
  if (typeof username !== 'string' || !/^[A-Za-z0-9]{3,20}$/.test(username)) {
    return err('INVALID_USERNAME', 'Username must be 3 to 20 letters or digits');
  }
  if (typeof password !== 'string' || password.length < 6) {
    return err('INVALID_PASSWORD', 'Password must be at least 6 characters');
  }
  if (users.some(u => u.username === username)) {
    return err('USERNAME_TAKEN', 'That username is already taken');
  }
  const userId = users.length + 1;
  users.push({ userId, username, passwordHash: hash(password) });
  const token = randomUUID();
  sessions[token] = userId;
  return { token };
}

/**
 * Log in an existing user. Error: INVALID_CREDENTIALS (unknown username or wrong password).
 */
export function login(username: string, password: string): { token: string } | ErrorObject {
  const user = users.find(u => u.username === username);
  if (user === undefined || typeof password !== 'string' || user.passwordHash !== hash(password)) {
    return err('INVALID_CREDENTIALS', 'Username or password is incorrect');
  }
  const token = randomUUID();
  sessions[token] = user.userId;
  return { token };
}

/**
 * Create a poll. Poll ids start at 1 and go up by 1.
 * Errors, checked in this order:
 *   INVALID_TOKEN    - the token is missing or not a real session
 *   INVALID_QUESTION - the question is not a string of 1 to 100 characters
 *   INVALID_OPTIONS  - `options` is not an array of 2 to 6 different, non-empty strings
 *
 * @returns {{ pollId: number } | ErrorObject}
 */
export function createPoll(token: string | undefined, question: string, options: string[]): { pollId: number } | ErrorObject {
  const userId = userIdFor(token);
  if (userId === undefined) {
    return err('INVALID_TOKEN', 'Invalid token');
  }
  if (typeof question !== 'string' || question.length < 1 || question.length > 100) {
    return err('INVALID_QUESTION', 'Question must be 1 to 100 characters');
  }
  if (
    !Array.isArray(options) ||
    options.length < 2 ||
    options.length > 6 ||
    options.some(o => typeof o !== 'string' || o === '') ||
    new Set(options).size !== options.length
  ) {
    return err('INVALID_OPTIONS', 'Options must be 2 to 6 different, non-empty strings');
  }
  const pollId = polls.length + 1;
  polls.push({ pollId, creatorId: userId, question, options: [...options], votes: {} });
  return { pollId };
}

/**
 * Vote for one option of a poll. Each user can vote once per poll.
 * Errors, checked in this order:
 *   INVALID_TOKEN   - the token is missing or not a real session
 *   POLL_NOT_FOUND  - there is no poll with that id
 *   INVALID_OPTION  - `option` is not one of the poll's options
 *   ALREADY_VOTED   - this user has already voted in this poll
 *
 * @returns {Record<string, never> | ErrorObject}
 */
export function vote(token: string | undefined, pollId: number, option: string): Record<string, never> | ErrorObject {
  const userId = userIdFor(token);
  if (userId === undefined) {
    return err('INVALID_TOKEN', 'Invalid token');
  }
  const poll = findPoll(pollId);
  if (poll === undefined) {
    return err('POLL_NOT_FOUND', 'No poll with that id');
  }
  if (!poll.options.includes(option)) {
    return err('INVALID_OPTION', 'That is not one of the options');
  }
  if (poll.votes[userId] !== undefined) {
    return err('ALREADY_VOTED', 'You have already voted in this poll');
  }
  poll.votes[userId] = option;
  return {};
}

/**
 * Get a poll with the number of votes each option has.
 * `options` are in the order they were given when the poll was created.
 * `yourVote` is the option the caller chose, or null if they have not voted.
 * Errors, checked in this order: INVALID_TOKEN, POLL_NOT_FOUND.
 *
 * @returns {{ question: string, options: { option: string, votes: number }[], yourVote: string | null } | ErrorObject}
 */
export function getPoll(token: string | undefined, pollId: number): { question: string, options: { option: string, votes: number }[], yourVote: string | null } | ErrorObject {
  const userId = userIdFor(token);
  if (userId === undefined) {
    return err('INVALID_TOKEN', 'Invalid token');
  }
  const poll = findPoll(pollId);
  if (poll === undefined) {
    return err('POLL_NOT_FOUND', 'No poll with that id');
  }
  const chosen = Object.values(poll.votes);
  return {
    question: poll.question,
    options: poll.options.map(option => ({ option, votes: chosen.filter(c => c === option).length })),
    yourVote: poll.votes[userId] ?? null,
  };
}

/**
 * List the polls in order of poll id. If `mine` is true only the polls created by the caller are listed,
 * otherwise every poll is listed.
 * Error: INVALID_TOKEN.
 *
 * @returns {{ polls: { pollId: number, question: string, totalVotes: number }[] } | ErrorObject}
 */
export function listPolls(token: string | undefined, mine: boolean): { polls: { pollId: number, question: string, totalVotes: number }[] } | ErrorObject {
  const userId = userIdFor(token);
  if (userId === undefined) {
    return err('INVALID_TOKEN', 'Invalid token');
  }
  return {
    polls: polls
      .filter(p => !mine || p.creatorId === userId)
      .map(p => ({ pollId: p.pollId, question: p.question, totalVotes: Object.keys(p.votes).length })),
  };
}
