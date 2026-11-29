import { SubmissionProfile, requiredFields, emailRegex, allowedDurations } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Validates a conference talk submission.
 * Returns 'Submission accepted.' or throws an Error (see exam paper).
 */
export function validateSubmission(sub: SubmissionProfile): string {
  const missing = requiredFields.filter(a => !Object.hasOwn(sub, a));
  if (missing.length > 0) {
    throw new Error(`Incomplete submission. Missing fields; ` + missing.sort().map(a => `'${a}'`).join(', ') + '.')
  }

  if ((sub.title as string).length < 5 || (sub.title as string).length > 60) {
    throw new Error(`Title '${sub.title}' must be 5-60 characters.`)
  }
  if (!emailRegex.test(sub.speakerEmail as string)) {
    throw new Error(`Invalid speaker email '${sub.speakerEmail}'.`)
  }
  if ((sub.abstract as string).split(' ').filter(a => a !== '').length < 20) {
    throw new Error(`Abstract has '${(sub.abstract as string).split(' ').filter(a => a !== '').length}' words; minimum is 20.`)
  }
  if (![20,40,60].includes(sub.durationMins as number)) {
    throw new Error(`Duration '${sub.durationMins}' not allowed; choose 20, 40 or 60.`)
  }
  return "Submission accepted."
}

