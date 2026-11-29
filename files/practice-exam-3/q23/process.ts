import { RunnerProfile } from './util';
import { validateRunner } from './validate';
// TODO: additional imports

///////////////////////////////////////////////////////////////////////////////
// Interfaces
///////////////////////////////////////////////////////////////////////////////

export interface Approval {
  runnerId: string | undefined;
  name: string | undefined;
  accepted: boolean;
  reason: string;
}

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Validates every runner and builds an approval record for each, in input order.
 */
export function processRegistrations(runners: RunnerProfile[]): Approval[] {
  let result: Approval[] = [];
  for (const runner of runners) {
    try {
      let res = validateRunner(runner);
      result.push({
        runnerId: runner.runnerId,
        name: runner.name,
        accepted: true,
        reason: res,
      })
    } catch (error) {
      result.push({
        runnerId: runner.runnerId,
        name: runner.name,
        accepted: false,
        reason: String(error),
      })
    }
  }
  return result;
}
