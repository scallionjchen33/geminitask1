import { BookingProfile, dailyRate, YOUNG_DRIVER_SURCHARGE } from './util';
import { validateBooking } from './validate';

///////////////////////////////////////////////////////////////////////////////
// Interfaces
///////////////////////////////////////////////////////////////////////////////

export type Quote =
  | { renterName: string | undefined; approved: true; total: number }
  | { renterName: string | undefined; approved: false; reason: string };

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Turns every booking into a quote, in the same order (see exam paper).
 */
export function quoteBookings(bookings: BookingProfile[]): Quote[] {
  return bookings.map((booking): Quote => {
    try {
      validateBooking(booking);
    } catch (e) {
      return {
        renterName: booking.renterName,
        approved: false,
        reason: e instanceof Error ? e.message : String(e),
      };
    }

    const days = booking.days as number;
    const age = booking.age as number;
    let total = dailyRate[booking.carClass as keyof typeof dailyRate] * days;
    if (days >= 7) {
      // integer arithmetic keeps the 10% discount exact
      total = (total * 90) / 100;
    }
    if (age < 25) {
      total += YOUNG_DRIVER_SURCHARGE * days;
    }
    return { renterName: booking.renterName, approved: true, total };
  });
}
