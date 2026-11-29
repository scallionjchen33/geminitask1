import { describe, test, expect } from 'vitest';
import { ClassBooking, bookingsByClassType, totalRevenueByPlan } from './gym';

const base: ClassBooking = {
  bookingId: 1,
  status: 'confirmed',
  member: { name: 'Alice Smith', plan: 'Basic', yearsMember: 1 },
  session: { studio: 'Newtown', classType: 'Yoga', peakTime: false },
  addOns: { towelHire: false, guestPasses: 0, protein: 'None' },
};

const make = (over: Partial<ClassBooking> & { classType?: 'Yoga' | 'Spin' | 'HIIT'; peak?: boolean; plan?: 'Basic' | 'Plus' | 'Premium' } = {}): ClassBooking => {
  const { classType, peak, plan, ...rest } = over;
  return {
    ...base,
    ...rest,
    member: { ...base.member, plan: plan ?? 'Basic' },
    session: { ...base.session, classType: classType ?? 'Yoga', peakTime: peak ?? false },
  };
};

describe('bookingsByClassType', () => {
  test('no bookings', () => {
    expect(bookingsByClassType([])).toStrictEqual({ yoga: 0, spin: 0, hiit: 0 });
  });

  test('counts each class type', () => {
    expect(bookingsByClassType([
      make(), make({ classType: 'Spin' }), make({ classType: 'Spin' }), make({ classType: 'HIIT' }),
    ])).toStrictEqual({ yoga: 1, spin: 2, hiit: 1 });
  });

  test('guest passes do not change booking counts', () => {
    expect(bookingsByClassType([
      { ...make({ classType: 'HIIT' }), addOns: { towelHire: false, guestPasses: 5, protein: 'None' } },
    ])).toStrictEqual({ yoga: 0, spin: 0, hiit: 1 });
  });

  test('ignores cancelled and waitlisted bookings', () => {
    expect(bookingsByClassType([
      make({ status: 'cancelled' }),
      make({ status: 'waitlisted', classType: 'Spin' }),
      make({ classType: 'Spin' }),
    ])).toStrictEqual({ yoga: 0, spin: 1, hiit: 0 });
  });
});

describe('totalRevenueByPlan', () => {
  const closeTo = (r: { basic: number; plus: number; premium: number }, e: { basic: number; plus: number; premium: number }) => {
    expect(r.basic).toBeCloseTo(e.basic, 2);
    expect(r.plus).toBeCloseTo(e.plus, 2);
    expect(r.premium).toBeCloseTo(e.premium, 2);
  };

  test('no bookings', () => {
    expect(totalRevenueByPlan([])).toStrictEqual({ basic: 0, plus: 0, premium: 0 });
  });

  test('class prices for Basic members (no discount)', () => {
    closeTo(totalRevenueByPlan([make(), make({ classType: 'Spin' }), make({ classType: 'HIIT' })]),
      { basic: 75, plus: 0, premium: 0 });
  });

  test('peak surcharge is added before the plan discount', () => {
    // HIIT 30 + 5 peak = 35; Plus 10% off => 31.5; Premium 20% off => 28
    closeTo(totalRevenueByPlan([
      make({ classType: 'HIIT', peak: true, plan: 'Plus' }),
      make({ classType: 'HIIT', peak: true, plan: 'Premium' }),
    ]), { basic: 0, plus: 31.5, premium: 28 });
  });

  test('add-ons are never discounted', () => {
    // Premium Yoga 20 * 0.8 = 16; towel 3; 2 guest passes 30; Shake 8 => 57
    closeTo(totalRevenueByPlan([
      { ...make({ plan: 'Premium' }), addOns: { towelHire: true, guestPasses: 2, protein: 'Shake' } },
    ]), { basic: 0, plus: 0, premium: 57 });
  });

  test('protein bar price', () => {
    closeTo(totalRevenueByPlan([
      { ...make(), addOns: { towelHire: false, guestPasses: 0, protein: 'Bar' } },
    ]), { basic: 25, plus: 0, premium: 0 });
  });

  test('ignores cancelled and waitlisted bookings', () => {
    closeTo(totalRevenueByPlan([
      make({ status: 'cancelled', classType: 'HIIT' }),
      make({ status: 'waitlisted', classType: 'HIIT' }),
      make(),
    ]), { basic: 20, plus: 0, premium: 0 });
  });
});
