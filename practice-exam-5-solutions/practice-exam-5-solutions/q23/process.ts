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
  const schedule: Schedule = { accepted: [], rejected: [], totalMinutes: 0 };

  for (const sub of subs) {
    try {
      validateSubmission(sub);
    } catch (e) {
      schedule.rejected.push({
        title: sub.title,
        reason: e instanceof Error ? e.message : String(e),
      });
      continue;
    }

    const title = sub.title as string;
    const duration = sub.durationMins as number;
    if (schedule.totalMinutes + duration > MAX_TOTAL_MINUTES) {
      schedule.rejected.push({ title, reason: `Schedule full; '${title}' does not fit.` });
    } else {
      schedule.accepted.push({ title, durationMins: duration });
      schedule.totalMinutes += duration;
    }
  }

  return schedule;
}
