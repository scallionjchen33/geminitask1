import { State } from './util';
import { nextState } from './transition';

///////////////////////////////////////////////////////////////////////////////
// Interfaces
///////////////////////////////////////////////////////////////////////////////

export interface Skipped {
  event: string;
  reason: string;
}

export interface ReplayResult {
  finalState: State;
  applied: string[];
  skipped: Skipped[];
}

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Replays a list of events against an order, starting in `start`
 * (see exam paper). Events that can't be applied are skipped, not fatal.
 */
export function replay(eventList: string[], start: State = 'created'): ReplayResult {
  // TODO: complete me!
  return { finalState: start, applied: [], skipped: [] };
}
