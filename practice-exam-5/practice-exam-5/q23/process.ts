import { SubmissionProfile, MAX_TOTAL_MINUTES } from './util';
import { validateSubmission } from './validate';

///////////////////////////////////////////////////////////////////////////////
// Interfaces
///////////////////////////////////////////////////////////////////////////////

export interface Talk {
  title: string;
  durationMins: number;
}

export interface Rejection {
  title: string | undefined;
  reason: string;
}

export interface Schedule {
  accepted: Talk[];
  rejected: Rejection[];
  totalMinutes: number;
}

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////
type erroree = {
  message: string,
}
/**
 * Builds a conference schedule from a batch of submissions (see exam paper).
 */
export function buildSchedule(subs: SubmissionProfile[]): Schedule {
  const result: Schedule = {
    accepted: [],
    rejected: [],
    totalMinutes: 0,
  }
  for (const sub of subs) {
    try {
      validateSubmission(sub);
      if (result.totalMinutes + (sub.durationMins as number ?? 0) > MAX_TOTAL_MINUTES) {
        throw new Error(`Schedule full; '${sub.title as string}' does not fit.`)
      }
      result.accepted.push({title: sub.title as string, durationMins: sub.durationMins as number})
      result.totalMinutes += sub.durationMins as number;
    } catch(error) {
      result.rejected.push({title: sub.title as string, reason: (error as erroree).message as string});
    }
  }
  return result;
}

