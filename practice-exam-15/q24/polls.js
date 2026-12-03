const users = new Map([
  ['alice-token', 1],
  ['bob-token', 2],
]);

let polls = [];
let nextPollId = 1;

export function clear() {
  // TODO: clear poll data and reset the next ID
}

export function createPoll(token, question, options) {
  // TODO
}

export function vote(token, pollId, option) {
  // TODO
}

export function getPoll(token, pollId) {
  // TODO
}

export function listPolls(token, mine = false) {
  // TODO
}

export { users };
