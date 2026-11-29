import { describe, test, expect } from 'vitest';
import { TicketOrder, totalAttendees, totalRevenueByTicketType } from './festival';

const base: TicketOrder = {
  orderId: 1,
  paymentConfirmed: true,
  buyer: { fullName: 'Alice Smith', age: 22, ticketType: 'GA' },
  event: { city: 'Sydney', camping: false, parking: false },
  additionalTickets: { adults: 0, students: 0 },
  purchases: { merchandise: 'None', donationAmount: 0 },
};

const withCity = (city: 'Sydney' | 'Melbourne', adults = 0, students = 0, extra: Partial<TicketOrder> = {}): TicketOrder => ({
  ...base,
  event: { ...base.event, city },
  additionalTickets: { adults, students },
  ...extra,
});

describe('totalAttendees', () => {
  test('no orders', () => {
    expect(totalAttendees([])).toStrictEqual({ sydney: 0, melbourne: 0 });
  });

  test('buyer alone counts as one attendee', () => {
    expect(totalAttendees([base, withCity('Melbourne')])).toStrictEqual({ sydney: 1, melbourne: 1 });
  });

  test('buyers + additional tickets', () => {
    expect(totalAttendees([
      withCity('Sydney', 2, 1),
      withCity('Melbourne', 1, 1),
      withCity('Sydney', 0, 3),
    ])).toStrictEqual({ sydney: 4 + 4, melbourne: 3 });
  });

  test('ignores unconfirmed orders', () => {
    expect(totalAttendees([
      withCity('Sydney', 1, 1),
      withCity('Melbourne', 10, 5, { paymentConfirmed: false, orderId: 2 }),
      withCity('Melbourne', 2, 0, { orderId: 3 }),
    ])).toStrictEqual({ sydney: 3, melbourne: 3 });
  });
});

describe('totalRevenueByTicketType', () => {
  test('no orders', () => {
    expect(totalRevenueByTicketType([])).toStrictEqual({ ga: 0, vip: 0, backstage: 0 });
  });

  test('base ticket prices only', () => {
    expect(totalRevenueByTicketType([
      base,
      { ...base, orderId: 2, buyer: { ...base.buyer, ticketType: 'VIP' } },
      { ...base, orderId: 3, buyer: { ...base.buyer, ticketType: 'Backstage' } },
    ])).toStrictEqual({ ga: 100, vip: 220, backstage: 400 });
  });

  test('everything on one order', () => {
    // VIP 220 + camping 60 + parking 25 + 2 adults 180 + 1 student 60 + Hat 30 + donation 15 = 590
    expect(totalRevenueByTicketType([{
      ...base,
      buyer: { ...base.buyer, ticketType: 'VIP' },
      event: { city: 'Melbourne', camping: true, parking: true },
      additionalTickets: { adults: 2, students: 1 },
      purchases: { merchandise: 'Hat', donationAmount: 15 },
    }])).toStrictEqual({ ga: 0, vip: 590, backstage: 0 });
  });

  test('merchandise prices', () => {
    const merch = (m: 'Tshirt' | 'Poster' | 'Hat' | 'None', id: number): TicketOrder =>
      ({ ...base, orderId: id, purchases: { merchandise: m, donationAmount: 0 } });
    // 4 GA tickets (400) + 40 + 15 + 30 + 0
    expect(totalRevenueByTicketType([merch('Tshirt', 1), merch('Poster', 2), merch('Hat', 3), merch('None', 4)]))
      .toStrictEqual({ ga: 485, vip: 0, backstage: 0 });
  });

  test('ignores unconfirmed orders', () => {
    expect(totalRevenueByTicketType([
      base,
      { ...base, orderId: 2, paymentConfirmed: false, purchases: { merchandise: 'Hat', donationAmount: 999 } },
    ])).toStrictEqual({ ga: 100, vip: 0, backstage: 0 });
  });
});
