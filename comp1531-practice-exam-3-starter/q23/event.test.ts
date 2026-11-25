import { describe, test, expect } from 'vitest';
import { ConferenceRegistration, totalWorkshopEnrollments, totalRevenueByTicketTier } from './event';

const baseReg: ConferenceRegistration = {
  registrationId: 101,
  confirmed: true,
  attendee: { name: 'Alex Johnson', ticketTier: 'General' },
  workshops: ['AI', 'Cloud'],
  addOns: { networkingDinner: true, hotelBooking: false, donationAmount: 50 }
};

describe('totalWorkshopEnrollments', () => {
  test('counts enrollments for confirmed bookings only', () => {
    const regs: ConferenceRegistration[] = [
      baseReg,
      { ...baseReg, registrationId: 102, confirmed: false, workshops: ['Cybersecurity'] },
      { ...baseReg, registrationId: 103, workshops: ['Cybersecurity', 'AI'] }
    ];
    expect(totalWorkshopEnrollments(regs)).toStrictEqual({
      ai: 2,
      cloud: 1,
      cybersecurity: 1
    });
  });
});

describe('totalRevenueByTicketTier', () => {
  test('calculates correct revenue grouped by tier', () => {
    const regs: ConferenceRegistration[] = [
      baseReg, // General ticket: 150 + 2*40 (workshops) + 80 (dinner) + 50 (donation) = 360
      {
        registrationId: 104,
        confirmed: true,
        attendee: { name: 'Sam Lee', ticketTier: 'VIP' },
        workshops: ['Cloud'],
        addOns: { networkingDinner: false, hotelBooking: true, donationAmount: 100 }
      } // VIP ticket: 350 + 40 + 200 (hotel) + 100 = 690
    ];

    expect(totalRevenueByTicketTier(regs)).toStrictEqual({
      general: 360,
      vip: 690,
      speaker: 0
    });
  });
});
