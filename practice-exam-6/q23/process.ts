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
  // TODO: complete me!
  return [];
}
