import { SubmissionProfile, requiredFields, emailRegex, allowedDurations } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Validates a conference talk submission.
 * Returns 'Submission accepted.' or throws an Error (see exam paper).
 */
export function validateSubmission(sub: SubmissionProfile): string {
  const missing = requiredFields.filter(f => sub[f] === undefined).sort();
  if (missing.length > 0) {
    const list = missing.map(f => `'${f}'`).join(', ');
    throw new Error(`Incomplete submission. Missing fields; ${list}.`);
  }

  const title = sub.title as string;
  if (title.length < 5 || title.length > 60) {
    throw new Error(`Title '${title}' must be 5-60 characters.`);
  }

  if (!emailRegex.test(sub.speakerEmail as string)) {
    throw new Error(`Invalid speaker email '${sub.speakerEmail}'.`);
  }

  const words = (sub.abstract as string).split(' ').filter(w => w !== '').length;
  if (words < 20) {
    throw new Error(`Abstract has '${words}' words; minimum is 20.`);
  }

  if (!allowedDurations.includes(sub.durationMins as number)) {
    throw new Error(`Duration '${sub.durationMins}' not allowed; choose 20, 40 or 60.`);
  }

  return 'Submission accepted.';
}
