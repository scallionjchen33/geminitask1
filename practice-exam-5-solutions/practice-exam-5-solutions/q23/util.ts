///////////////////////////////////////////////////////////////////////////////
// Interface and Constants
///////////////////////////////////////////////////////////////////////////////

export type Topic = 'Frontend' | 'Backend' | 'DevOps';

export interface SubmissionProfile {
  title?: string;
  abstract?: string;
  speakerEmail?: string;
  durationMins?: number;
  topic?: Topic;
}

export const requiredFields: (keyof SubmissionProfile)[] = [
  'title',
  'abstract',
  'speakerEmail',
  'durationMins',
  'topic',
];

// Very simple email check: something@something.something (no spaces)
export const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export const allowedDurations = [20, 40, 60];

// The conference day has 240 minutes of talk time available
export const MAX_TOTAL_MINUTES = 240;
