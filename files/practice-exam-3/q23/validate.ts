import { RunnerProfile, requiredFields, runnerIdRegex } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Validates a runner's registration profile.
 * Returns 'Registration accepted.' or throws an Error (see exam paper).
 */
export function validateRunner(runner: RunnerProfile): string {
  let alp = requiredFields.sort();
  let miss = false;
  let missingstr = `Incomplete registration. Missing fields;`
  for (let field of alp) {
    if (!Object.hasOwn(runner, field)) {
      miss = true;
      missingstr += ` '${field}',`;
    }
  }
  if (miss) {
    let result = [...missingstr]
    result[result.length - 1] = '.';
    throw new Error(result.join(''));
  }

  if (runner.runnerId && !runnerIdRegex.test(runner.runnerId)) {
    throw new Error(`Provided runnerId '${runner.runnerId}' invalid format.`)
  }

  if (runner.age && runner.age < 16) {
    throw new Error(`Runner age '${runner.age}' below minimum for event.`)
  }

  if (runner.distance && !runner.medicalClearance && runner.distance === 'Marathon') {
    throw new Error(`Marathon entrants must have medical clearance.`);
  }

  return "Registration accepted."
}

