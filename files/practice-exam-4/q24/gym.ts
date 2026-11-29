///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

type BookingStatus = 'confirmed' | 'cancelled' | 'waitlisted';
type Plan = 'Basic' | 'Plus' | 'Premium';
type Studio = 'Surry Hills' | 'Newtown' | 'Bondi';
type ClassType = 'Yoga' | 'Spin' | 'HIIT';
type Protein = 'None' | 'Shake' | 'Bar';

export interface ClassBooking {
  bookingId: number;
  status: BookingStatus;
  member: {
    name: string;
    plan: Plan;
    yearsMember: number;
  };
  session: {
    studio: Studio;
    classType: ClassType;
    peakTime: boolean;
  };
  addOns: {
    towelHire: boolean;
    guestPasses: number;
    protein: Protein;
  };
}

///////////////////////////////////////////////////////////////////////////////
// Helper Types
///////////////////////////////////////////////////////////////////////////////

interface ClassTypeCount {
  yoga: number;
  spin: number;
  hiit: number;
}

interface RevenueByPlan {
  basic: number;
  plus: number;
  premium: number;
}

///////////////////////////////////////////////////////////////////////////////
// Sample Booking Data
///////////////////////////////////////////////////////////////////////////////

const bookings: ClassBooking[] = [
  {
    bookingId: 7001,
    status: 'confirmed',
    member: { name: 'Priya Nair', plan: 'Plus', yearsMember: 2 },
    session: { studio: 'Bondi', classType: 'Spin', peakTime: true },
    addOns: { towelHire: true, guestPasses: 1, protein: 'Shake' },
  },
];

///////////////////////////////////////////////////////////////////////////////
// Functions to Implement
///////////////////////////////////////////////////////////////////////////////

/**
 * Number of CONFIRMED bookings for each class type.
 * Cancelled and waitlisted bookings are ignored.
 *
 * @param {ClassBooking[]} bookings
 * @returns {ClassTypeCount}
 */
export function bookingsByClassType(bookings: ClassBooking[]): ClassTypeCount {
  let result: ClassTypeCount = {yoga: 0, spin: 0, hiit: 0};
  for (const booking of bookings) {
    if (booking.status !== 'confirmed') {
      continue;
    } 
    const key = booking.session.classType === "Yoga" ? "yoga" : booking.session.classType === "Spin" ? "spin" : "hiit" 
    result[key]++
  }
  return result;
}

/**
 * Total revenue grouped by the member's plan. Only CONFIRMED bookings count.
 * See the exam paper for the pricing rules.
 *
 * @param {ClassBooking[]} bookings
 * @returns {RevenueByPlan}
 */
export function totalRevenueByPlan(bookings: ClassBooking[]): RevenueByPlan {
  // TODO: complete me!
  return { basic: -1, plus: -1, premium: -1 };
}
