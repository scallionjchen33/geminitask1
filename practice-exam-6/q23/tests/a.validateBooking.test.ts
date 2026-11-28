import { describe, test, expect } from 'vitest';
import { BookingProfile } from '../util';
import { validateBooking } from '../validate';

describe('validateBooking', () => {
  const base: BookingProfile = {
    renterName: 'Kim Lee',
    licenceNumber: '12345678',
    age: 30,
    carClass: 'SUV',
    days: 5,
  };

  test('success - meets all requirements', () => {
    expect(validateBooking(base)).toBe('Booking valid.');
  });

  test('success - boundary values', () => {
    expect(validateBooking({ ...base, age: 21, carClass: 'Economy', days: 1 })).toBe('Booking valid.');
    expect(validateBooking({ ...base, age: 25, carClass: 'Luxury', days: 30 })).toBe('Booking valid.');
  });

  test.each(['1234567', '123456789', 'abcdefgh', '1234 678', ''])('error - licence "%s"', (licenceNumber) => {
    expect(() => validateBooking({ ...base, licenceNumber }))
      .toThrow(`Invalid licence number '${licenceNumber}'.`);
  });

  test.each([0, 18, 20])('error - age %s is under 21', (age) => {
    expect(() => validateBooking({ ...base, age })).toThrow(`Renter age '${age}' below minimum of 21.`);
  });

  test('error - luxury needs 25+', () => {
    expect(() => validateBooking({ ...base, age: 24, carClass: 'Luxury' }))
      .toThrow('Luxury class requires renter age of at least 25.');
  });

  test('a 24-year-old can still rent an SUV', () => {
    expect(validateBooking({ ...base, age: 24 })).toBe('Booking valid.');
  });

  test.each([0, 31, -2, 2.5])('error - %s days not allowed', (days) => {
    expect(() => validateBooking({ ...base, days })).toThrow(`Rental of '${days}' days not allowed; must be 1-30.`);
  });

  test('error - one missing field', () => {
    const { age, ...rest } = base;
    expect(() => validateBooking(rest)).toThrow("Incomplete booking. Missing fields; 'age'.");
  });

  test('error - all missing, alphabetised', () => {
    expect(() => validateBooking({}))
      .toThrow("Incomplete booking. Missing fields; 'age', 'carClass', 'days', 'licenceNumber', 'renterName'.");
  });

  test('error order - missing, licence, age, luxury, days', () => {
    const bad: BookingProfile = { renterName: 'x', licenceNumber: 'bad', age: 10, carClass: 'Luxury', days: 99 };
    expect(() => validateBooking(bad)).toThrow("Invalid licence number 'bad'.");
    expect(() => validateBooking({ ...bad, licenceNumber: '12345678' })).toThrow("Renter age '10' below minimum of 21.");
    expect(() => validateBooking({ ...bad, licenceNumber: '12345678', age: 22 }))
      .toThrow('Luxury class requires renter age of at least 25.');
    expect(() => validateBooking({ ...bad, licenceNumber: '12345678', age: 30 }))
      .toThrow("Rental of '99' days not allowed; must be 1-30.");
  });
});
