import { describe, test, expect } from 'vitest';
import { Enrolment, enrolledPerTerm, totalFeesByCourse } from './enrolment';

type Over = {
  status?: Enrolment['status']; code?: string; term?: Enrolment['course']['term']; units?: number;
  residency?: Enrolment['student']['residency']; scholarship?: boolean; late?: boolean;
};
const make = (o: Over = {}): Enrolment => ({
  enrolmentId: 1,
  status: o.status ?? 'enrolled',
  student: { name: 'Sam', residency: o.residency ?? 'domestic', scholarship: o.scholarship ?? false },
  course: { code: o.code ?? 'COMP1531', term: o.term ?? 'T1', units: o.units ?? 6 },
  lateEnrolment: o.late ?? false,
});

describe('enrolledPerTerm', () => {
  test('no enrolments', () => {
    expect(enrolledPerTerm([])).toStrictEqual({ t1: 0, t2: 0, t3: 0 });
  });

  test('counts each term', () => {
    expect(enrolledPerTerm([
      make(), make({ term: 'T2' }), make({ term: 'T2' }), make({ term: 'T3' }),
    ])).toStrictEqual({ t1: 1, t2: 2, t3: 1 });
  });

  test('ignores withdrawn and waitlisted', () => {
    expect(enrolledPerTerm([
      make({ status: 'withdrawn' }),
      make({ status: 'waitlisted', term: 'T3' }),
      make({ term: 'T3' }),
    ])).toStrictEqual({ t1: 0, t2: 0, t3: 1 });
  });
});

describe('totalFeesByCourse', () => {
  test('no enrolments', () => {
    expect(totalFeesByCourse([])).toStrictEqual({});
  });

  test('domestic = $120 per unit', () => {
    expect(totalFeesByCourse([make()])).toStrictEqual({ COMP1531: 720 });
  });

  test('international = $300 per unit', () => {
    expect(totalFeesByCourse([make({ residency: 'international' })])).toStrictEqual({ COMP1531: 1800 });
  });

  test('scholarship halves the unit fee', () => {
    expect(totalFeesByCourse([make({ scholarship: true })])).toStrictEqual({ COMP1531: 360 });
    expect(totalFeesByCourse([make({ scholarship: true, residency: 'international' })])).toStrictEqual({ COMP1531: 900 });
  });

  test('late fee is a flat $50 that is NOT halved by a scholarship', () => {
    expect(totalFeesByCourse([make({ late: true })])).toStrictEqual({ COMP1531: 770 });
    expect(totalFeesByCourse([make({ late: true, scholarship: true })])).toStrictEqual({ COMP1531: 410 });
  });

  test('fees are summed per course code', () => {
    expect(totalFeesByCourse([
      make({ code: 'COMP1531' }),
      make({ code: 'MATH1081', units: 6 }),
      make({ code: 'COMP1531', residency: 'international' }),
    ])).toStrictEqual({ COMP1531: 2520, MATH1081: 720 });
  });

  test('ignores withdrawn and waitlisted, and courses with no enrolled students do not appear', () => {
    const result = totalFeesByCourse([
      make({ code: 'GONE1111', status: 'withdrawn' }),
      make({ code: 'WAIT2222', status: 'waitlisted' }),
      make({ code: 'COMP1531' }),
    ]);
    expect(Object.keys(result)).toStrictEqual(['COMP1531']);
  });
});
