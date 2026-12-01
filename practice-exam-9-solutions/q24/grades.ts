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
  let total = 0;
  let failedHurdle = false;

  for (const a of assessments) {
    if (a.outOf <= 0 || a.mark < 0 || a.mark > a.outOf) {
      throw new Error('Invalid assessment');
    }
    const fraction = a.mark / a.outOf;
    total += fraction * a.weight;
    if (a.hurdle && fraction < 0.5) {
      failedHurdle = true;
    }
  }

  const rounded = Math.round(total);
  return failedHurdle && rounded >= 50 ? 49 : rounded;
}

/**
 * The grade for a final mark: 85+ is 'HD', 75-84 'DN', 65-74 'CR', 50-64 'PS', anything lower 'FL'.
 */
export function gradeFor(mark: number): Grade {
  if (mark >= 85) {
    return 'HD';
  } else if (mark >= 75) {
    return 'DN';
  } else if (mark >= 65) {
    return 'CR';
  } else if (mark >= 50) {
    return 'PS';
  }
  return 'FL';
}

/**
 * Works out the final mark and grade of every student and ranks them. Results are ordered by
 * mark (highest first) and then by name A-Z. Students with the same mark share a rank, and the
 * next rank is skipped (e.g. 1, 1, 3). A student whose assessments are invalid makes this
 * function throw (don't catch the error).
 */
export function rankStudents(students: Student[]): Result[] {
  const results = students.map(s => {
    const mark = finalMark(s.assessments);
    return { name: s.name, mark, grade: gradeFor(mark), rank: 0 };
  });

  results.sort((a, b) => b.mark - a.mark || a.name.localeCompare(b.name));

  for (const r of results) {
    r.rank = 1 + results.filter(other => other.mark > r.mark).length;
  }
  return results;
}
