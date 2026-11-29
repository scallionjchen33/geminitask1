import { RunnerProfile } from './util';
import { validateRunner } from './validate';

export interface Approval {
  runnerId: string | undefined;
  name: string | undefined;
  accepted: boolean;
  reason: string;
}

export function processRegistrations(runners: RunnerProfile[]): Approval[] {
  return runners.map((runner): Approval => {
    try {
      return {
        runnerId: runner.runnerId,
        name: runner.name,
        accepted: true,
        reason: validateRunner(runner),
      };
    } catch (e) {
      return {
        runnerId: runner.runnerId,
        name: runner.name,
        accepted: false,
        reason: e instanceof Error ? e.message : String(e),
      };
    }
  });
}
