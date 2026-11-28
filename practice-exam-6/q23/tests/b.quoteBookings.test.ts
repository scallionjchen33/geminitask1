import { describe, test, expect } from 'vitest';
import { quoteBookings } from '../process';
import { BookingProfile } from '../util';

const booking = (over: Partial<BookingProfile> = {}): BookingProfile => ({
  renterName: 'Kim', licenceNumber: '12345678', age: 30, carClass: 'Economy', days: 3, ...over,
});

describe('quoteBookings()', () => {
  test('empty input', () => {
    expect(quoteBookings([])).toStrictEqual([]);
  });

  test('basic price = daily rate x days', () => {
    expect(quoteBookings([booking()])).toStrictEqual([{ renterName: 'Kim', approved: true, total: 120 }]);
    expect(quoteBookings([booking({ carClass: 'SUV', days: 2 })])[0]).toMatchObject({ total: 140 });
    expect(quoteBookings([booking({ carClass: 'Luxury', days: 1 })])[0]).toMatchObject({ total: 120 });
  });

  test('7 or more days get 10% off the rental', () => {
    expect(quoteBookings([booking({ days: 6 })])[0]).toMatchObject({ total: 240 });
    expect(quoteBookings([booking({ days: 7 })])[0]).toMatchObject({ total: 252 });
    expect(quoteBookings([booking({ carClass: 'SUV', days: 10 })])[0]).toMatchObject({ total: 630 });
  });

  test('renters under 25 pay $15 per day extra (age 25 does not)', () => {
    expect(quoteBookings([booking({ age: 24 })])[0]).toMatchObject({ total: 165 });
    expect(quoteBookings([booking({ age: 25 })])[0]).toMatchObject({ total: 120 });
  });

  test('the young-driver surcharge is NOT discounted', () => {
    // Economy 40 x 10 = 400 -> 360 after discount, + 15 x 10 = 150 -> 510
    expect(quoteBookings([booking({ age: 22, days: 10 })])[0]).toMatchObject({ total: 510 });
  });

  test('rejected bookings carry the validation message', () => {
    expect(quoteBookings([booking({ age: 19 })])).toStrictEqual([
      { renterName: 'Kim', approved: false, reason: "Renter age '19' below minimum of 21." },
    ]);
  });

  test('mixed results keep input order', () => {
    const result = quoteBookings([
      booking({ renterName: 'A' }),
      booking({ renterName: 'B', licenceNumber: 'bad' }),
      booking({ renterName: 'C', carClass: 'SUV' }),
    ]);
    expect(result.map(q => q.renterName)).toStrictEqual(['A', 'B', 'C']);
    expect(result.map(q => q.approved)).toStrictEqual([true, false, true]);
    expect(result[1]).toMatchObject({ reason: "Invalid licence number 'bad'." });
  });

  test('incomplete booking has an undefined renterName and does not stop processing', () => {
    const result = quoteBookings([{ days: 3 }, booking({ renterName: 'After' })]);
    expect(result[0]?.renterName).toBeUndefined();
    expect(result[0]).toMatchObject({
      approved: false,
      reason: "Incomplete booking. Missing fields; 'age', 'carClass', 'licenceNumber', 'renterName'.",
    });
    expect(result[1]).toMatchObject({ renterName: 'After', approved: true });
  });
});
