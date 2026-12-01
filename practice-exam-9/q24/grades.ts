///////////////////////////////////////////////////////////////////////////////
// Interfaces
///////////////////////////////////////////////////////////////////////////////

export interface Assessment {
  name: string;
  weight: number; // percentage of the course; all weights for a student add up to 100
  mark: number;
  outOf: number;
  hurdle?: boolean; // if true, the student must score at least 50% on this assessment
}

export type Grade = 'HD' | 'DN' | 'CR' | 'PS' | 'FL';

export interface Student {
  name: string;
  assessments: Assessment[];
}

export interface Result {
  name: string;
  mark: number;
  grade: Grade;
  rank: number;
}

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * The final course mark out of 100, rounded to the nearest whole number (Math.round).
 * Each assessment contributes (mark / outOf) x weight.
 * Hurdle rule: if any assessment with `hurdle: true` scored below 50% (mark / outOf < 0.5)
 * and the rounded total is 50 or more, the final mark is capped at 49.
 * Throws an Error('Invalid assessment') if any assessment has outOf <= 0, a negative mark,
 * or a mark greater than outOf.
 */
export function finalMark(assessments: Assessment[]): number {
// TODO: complete me!
return -1;
}

/**
 * The grade for a final mark: 85+ is 'HD', 75-84 'DN', 65-74 'CR', 50-64 'PS', anything lower 'FL'.
 */
export function gradeFor(mark: number): Grade {
// TODO: complete me!
return 'FL';
}

/**
 * Works out the final mark and grade of every student and ranks them. Results are ordered by
 * mark (highest first) and then by name A-Z. Students with the same mark share a rank, and the
 * next rank is skipped (e.g. 1, 1, 3). A student whose assessments are invalid makes this
 * function throw (don't catch the error).
 */
export function rankStudents(students: Student[]): Result[] {
// TODO: complete me!
return [];
}
