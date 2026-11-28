///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

type EnrolStatus = 'enrolled' | 'withdrawn' | 'waitlisted';
type Residency = 'domestic' | 'international';
type Term = 'T1' | 'T2' | 'T3';

export interface Enrolment {
  enrolmentId: number;
  status: EnrolStatus;
  student: {
    name: string;
    residency: Residency;
    scholarship: boolean;
  };
  course: {
    code: string;
    term: Term;
    units: number;
  };
  lateEnrolment: boolean;
}

///////////////////////////////////////////////////////////////////////////////
// Helper Types
///////////////////////////////////////////////////////////////////////////////

interface TermCount {
  t1: number;
  t2: number;
  t3: number;
}

// Maps a course code (e.g. 'COMP1531') to the total fees collected for it
type FeesByCourse = Record<string, number>;

///////////////////////////////////////////////////////////////////////////////
// Sample Enrolment Data
///////////////////////////////////////////////////////////////////////////////

const enrolments: Enrolment[] = [
  {
    enrolmentId: 5001,
    status: 'enrolled',
    student: { name: 'Lena Park', residency: 'domestic', scholarship: true },
    course: { code: 'COMP1531', term: 'T3', units: 6 },
    lateEnrolment: false,
  },
];

///////////////////////////////////////////////////////////////////////////////
// Functions to Implement
///////////////////////////////////////////////////////////////////////////////

/**
 * Number of ENROLLED students in each term.
 * Withdrawn and waitlisted enrolments are ignored.
 *
 * @param {Enrolment[]} enrolments
 * @returns {TermCount}
 */
export function enrolledPerTerm(enrolments: Enrolment[]): TermCount {
  // TODO: complete me!
  return { t1: -1, t2: -1, t3: -1 };
}

/**
 * Total fees for each course code, using only ENROLLED enrolments.
 * A course only appears in the result if it has at least one enrolled student.
 * See the exam paper for how one enrolment's fee is calculated.
 *
 * @param {Enrolment[]} enrolments
 * @returns {FeesByCourse}
 */
export function totalFeesByCourse(enrolments: Enrolment[]): FeesByCourse {
  // TODO: complete me!
  return {};
}
