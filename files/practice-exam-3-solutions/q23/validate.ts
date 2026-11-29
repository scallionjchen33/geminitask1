import { RunnerProfile, requiredFields, runnerIdRegex } from './util';

export function validateRunner(runner: RunnerProfile): string {
  // `=== undefined` (not falsy!) so that age 0 / medicalClearance false aren't "missing"
  const missing = requiredFields.filter(f => runner[f] === undefined).sort();
  if (missing.length > 0) {
    const list = missing.map(f => `'${f}'`).join(', ');
    throw new Error(`Incomplete registration. Missing fields; ${list}.`);
  }

  if (!runnerIdRegex.test(runner.runnerId as string)) {
    throw new Error(`Provided runnerId '${runner.runnerId}' invalid format.`);
  }

  if ((runner.age as number) < 16) {
    throw new Error(`Runner age '${runner.age}' below minimum for event.`);
  }

  if (runner.distance === 'Marathon' && !runner.medicalClearance) {
    throw new Error('Marathon entrants must have medical clearance.');
  }

  return 'Registration accepted.';
}
