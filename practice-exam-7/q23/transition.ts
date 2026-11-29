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
  // TODO: complete me!
  return 'created';
}
