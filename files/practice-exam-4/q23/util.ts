///////////////////////////////////////////////////////////////////////////////
// Interface and Constants
///////////////////////////////////////////////////////////////////////////////

export type Track = 'AI' | 'Web' | 'Mobile';

export interface TeamProfile {
  teamName?: string;
  contactEmail?: string;
  members?: string[];
  track?: Track;
  hasMentor?: boolean;
}

export const requiredFields: (keyof TeamProfile)[] = [
  'teamName',
  'contactEmail',
  'members',
  'track',
  'hasMentor',
];

// Very simple email check: something@something.something (no spaces)
export const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
