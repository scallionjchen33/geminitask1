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

/**
 * Builds a conference schedule from a batch of submissions (see exam paper).
 */
export function buildSchedule(subs: SubmissionProfile[]): Schedule {
  // TODO: complete me!
  return { accepted: [], rejected: [], totalMinutes: 0 };
}
