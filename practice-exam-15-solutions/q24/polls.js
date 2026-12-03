const users = new Map([
  ['alice-token', 1],
  ['bob-token', 2],
]);

let polls = [];
let nextPollId = 1;

function getUser(token) {
  const userId = users.get(token);
  if (userId === undefined) throw new Error('INVALID_TOKEN');
  return userId;
}

function getPollRecord(pollId) {
  const poll = polls.find((item) => item.pollId === Number(pollId));
  if (!poll) throw new Error('POLL_NOT_FOUND');
  return poll;
}

export function clear() {
  polls = [];
  nextPollId = 1;
}

export function createPoll(token, question, options) {
  const creatorId = getUser(token);
  if (typeof question !== 'string' || !question.trim()) throw new Error('INVALID_QUESTION');
  if (!Array.isArray(options)
    || options.length < 2
    || options.some((option) => typeof option !== 'string' || !option.trim())
    || new Set(options).size !== options.length) {
    throw new Error('INVALID_OPTIONS');
  }
  const pollId = nextPollId;
  polls.push({
    pollId,
    creatorId,
    question: question.trim(),
    options: [...options],
    votes: new Map(),
  });
  nextPollId += 1;
  return { pollId };
}

export function vote(token, pollId, option) {
  const userId = getUser(token);
  const poll = getPollRecord(pollId);
  if (!poll.options.includes(option)) throw new Error('INVALID_OPTION');
  if (poll.votes.has(userId)) throw new Error('ALREADY_VOTED');
  poll.votes.set(userId, option);
  return {};
}

export function getPoll(token, pollId) {
  const userId = getUser(token);
  const poll = getPollRecord(pollId);
  return {
    question: poll.question,
    options: poll.options.map((option) => ({
      option,
      votes: [...poll.votes.values()].filter((voteOption) => voteOption === option).length,
    })),
    yourVote: poll.votes.get(userId) ?? null,
  };
}

export function listPolls(token, mine = false) {
  const userId = getUser(token);
  return {
    polls: polls
      .filter((poll) => !mine || poll.creatorId === userId)
      .map((poll) => ({
        pollId: poll.pollId,
        question: poll.question,
        totalVotes: poll.votes.size,
      })),
  };
}

export { users };
