///////////////////////////////////////////////////////////////////////////////
// Interface and Constants
///////////////////////////////////////////////////////////////////////////////

export type CarClass = 'Economy' | 'SUV' | 'Luxury';

export interface BookingProfile {
  renterName?: string;
  licenceNumber?: string;
  age?: number;
  carClass?: CarClass;
  days?: number;
}

export const requiredFields: (keyof BookingProfile)[] = [
  'renterName',
  'licenceNumber',
  'age',
  'carClass',
  'days',
];

// A licence number is exactly 8 digits
export const licenceRegex = /^[0-9]{8}$/;

// Price per day
export const dailyRate: Record<CarClass, number> = {
  Economy: 40,
  SUV: 70,
  Luxury: 120,
};

// Renters under 25 pay this extra amount for every day of the rental
export const YOUNG_DRIVER_SURCHARGE = 15;
