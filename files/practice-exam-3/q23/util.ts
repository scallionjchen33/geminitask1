///////////////////////////////////////////////////////////////////////////////
// Interface and Constants
///////////////////////////////////////////////////////////////////////////////

export type Distance = '10K' | 'Half' | 'Marathon';

export interface RunnerProfile {
  name?: string;
  runnerId?: string;
  age?: number;
  distance?: Distance;
  medicalClearance?: boolean;
}

export const requiredFields: (keyof RunnerProfile)[] = [
  'name',
  'runnerId',
  'age',
  'distance',
  'medicalClearance',
];

// Runner ID consists of 2 uppercase letters followed by 6 digits e.g. AB123456
export const runnerIdRegex = /^[A-Z]{2}[0-9]{6}$/;
