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
  const result: TermCount = { t1: 0, t2: 0, t3: 0 };
  for (const e of enrolments) {
    if (e.status !== 'enrolled') {
      continue;
    }
    const key = e.course.term === 'T1' ? 't1' : e.course.term === 'T2' ? 't2' : 't3';
    result[key]++;
  }
  return result;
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
  const DOMESTIC_PER_UNIT = 120;
  const INTERNATIONAL_PER_UNIT = 300;
  const LATE_FEE = 50;

  const result: FeesByCourse = {};
  for (const e of enrolments) {
    if (e.status !== 'enrolled') {
      continue;
    }
    const perUnit = e.student.residency === 'domestic' ? DOMESTIC_PER_UNIT : INTERNATIONAL_PER_UNIT;
    let fee = e.course.units * perUnit;
    if (e.student.scholarship) {
      fee = (fee * 50) / 100;
    }
    if (e.lateEnrolment) {
      fee += LATE_FEE;
    }
    result[e.course.code] = (result[e.course.code] ?? 0) + fee;
  }
  return result;
}
