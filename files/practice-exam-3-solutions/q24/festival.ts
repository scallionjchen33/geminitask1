///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

type City = 'Sydney' | 'Melbourne';
type TicketType = 'GA' | 'VIP' | 'Backstage';
type Merch = 'Tshirt' | 'Poster' | 'Hat' | 'None';

export interface TicketOrder {
  orderId: number;
  paymentConfirmed: boolean;
  buyer: {
    fullName: string;
    age: number;
    ticketType: TicketType;
  };
  event: {
    city: City;
    camping: boolean;
    parking: boolean;
  };
  additionalTickets: {
    adults: number;
    students: number;
  };
  purchases: {
    merchandise: Merch;
    donationAmount: number;
  };
}

///////////////////////////////////////////////////////////////////////////////
// Helper Types
///////////////////////////////////////////////////////////////////////////////

interface AttendeeCount {
  sydney: number;
  melbourne: number;
}

interface RevenueByTicketType {
  ga: number;
  vip: number;
  backstage: number;
}

///////////////////////////////////////////////////////////////////////////////
// Sample Order Data
///////////////////////////////////////////////////////////////////////////////

const orders: TicketOrder[] = [
  {
    orderId: 3001,
    paymentConfirmed: true,
    buyer: { fullName: 'Mia Wong', age: 24, ticketType: 'VIP' },
    event: { city: 'Sydney', camping: true, parking: false },
    additionalTickets: { adults: 1, students: 2 },
    purchases: { merchandise: 'Hat', donationAmount: 10 },
  },
];

///////////////////////////////////////////////////////////////////////////////
// Functions to Implement
///////////////////////////////////////////////////////////////////////////////

const TICKET_PRICE: Record<TicketType, number> = { GA: 100, VIP: 220, Backstage: 400 };
const MERCH_PRICE: Record<Merch, number> = { Tshirt: 40, Poster: 15, Hat: 30, None: 0 };
const CAMPING = 60;
const PARKING = 25;
const ADULT_TICKET = 90;
const STUDENT_TICKET = 60;

function orderTotal(o: TicketOrder): number {
  return TICKET_PRICE[o.buyer.ticketType]
    + (o.event.camping ? CAMPING : 0)
    + (o.event.parking ? PARKING : 0)
    + o.additionalTickets.adults * ADULT_TICKET
    + o.additionalTickets.students * STUDENT_TICKET
    + MERCH_PRICE[o.purchases.merchandise]
    + o.purchases.donationAmount;
}

export function totalAttendees(orders: TicketOrder[]): AttendeeCount {
  const result: AttendeeCount = { sydney: 0, melbourne: 0 };
  for (const o of orders.filter(o => o.paymentConfirmed)) {
    const people = 1 + o.additionalTickets.adults + o.additionalTickets.students;
    if (o.event.city === 'Sydney') {
      result.sydney += people;
    } else {
      result.melbourne += people;
    }
  }
  return result;
}

export function totalRevenueByTicketType(orders: TicketOrder[]): RevenueByTicketType {
  const result: RevenueByTicketType = { ga: 0, vip: 0, backstage: 0 };
  for (const o of orders.filter(o => o.paymentConfirmed)) {
    const key = o.buyer.ticketType === 'GA' ? 'ga' : o.buyer.ticketType === 'VIP' ? 'vip' : 'backstage';
    result[key] += orderTotal(o);
  }
  return result;
}
