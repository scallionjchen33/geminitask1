import { State, OrderEvent, states, events, transitions } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Returns the state an order moves to when an event happens, or throws an Error
 * (see exam paper). `state` and `event` are plain strings because they may come
 * from outside the program and so might not be valid.
 */
export function nextState(state: string, event: string): State {
  if (!(states as readonly string[]).includes(state)) {
    throw new Error(`Unknown state '${state}'.`);
  }
  if (!(events as readonly string[]).includes(event)) {
    throw new Error(`Unknown event '${event}'.`);
  }

  const next = transitions[state as State][event as OrderEvent];
  if (next === undefined) {
    throw new Error(`Cannot '${event}' an order that is '${state}'.`);
  }
  return next;
}
