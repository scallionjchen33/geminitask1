import { BookingProfile, requiredFields, licenceRegex } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Validates a car rental booking.
 * Returns 'Booking valid.' or throws an Error (see exam paper).
 */
export function validateBooking(booking: BookingProfile): string {
  const missing = requiredFields.filter(f => booking[f] === undefined).sort();
  if (missing.length > 0) {
    const list = missing.map(f => `'${f}'`).join(', ');
    throw new Error(`Incomplete booking. Missing fields; ${list}.`);
  }

  if (!licenceRegex.test(booking.licenceNumber as string)) {
    throw new Error(`Invalid licence number '${booking.licenceNumber}'.`);
  }

  const age = booking.age as number;
  if (age < 21) {
    throw new Error(`Renter age '${age}' below minimum of 21.`);
  }

  if (booking.carClass === 'Luxury' && age < 25) {
    throw new Error('Luxury class requires renter age of at least 25.');
  }

  const days = booking.days as number;
  if (!Number.isInteger(days) || days < 1 || days > 30) {
    throw new Error(`Rental of '${days}' days not allowed; must be 1-30.`);
  }

  return 'Booking valid.';
}
