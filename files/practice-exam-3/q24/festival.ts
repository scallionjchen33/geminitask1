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

/**
 * Total number of people attending in each city.
 * The buyer counts as an attendee, as does every additional ticket.
 * Only orders with confirmed payment are counted.
 *
 * @param {TicketOrder[]} orders
 * @returns {AttendeeCount}
 */
export function totalAttendees(orders: TicketOrder[]): AttendeeCount {
  let result: AttendeeCount = { sydney: 0, melbourne: 0};

  for (const order of orders) {
    if (!order.paymentConfirmed) {
      continue;
    }
    const city = order.event.city.toLowerCase();
    if (city === "sydney" || city === "melbourne") {
      result[city] += order.additionalTickets.adults + order.additionalTickets.students + 1
    }
  }
  
  return result;
}

/**
 * Total revenue grouped by the buyer's ticket type.
 * Includes everything on the order (ticket, camping, parking, additional tickets,
 * merchandise and donation). Only orders with confirmed payment are counted.
 *
 * @param {TicketOrder[]} orders
 * @returns {RevenueByTicketType}
 */
export function totalRevenueByTicketType(orders: TicketOrder[]): RevenueByTicketType {
  const result: RevenueByTicketType = { ga: 0, vip: 0, backstage: 0 }
  
  for (const order of orders) {
    if (!order.paymentConfirmed) {
      continue;
    }
    const ticket = order.buyer.ticketType.toLowerCase();
    if (ticket === "ga" || ticket === "vip" || ticket === "backstage") {
      switch (ticket) {
        case "ga":
          result[ticket] += 100;
          break;
        case "vip":
          result[ticket] += 220;
          break;
        case "backstage":
          result[ticket] += 400;
          break;
      }

      result[ticket] += order.event.camping ? 60 : 0;
      result[ticket] += order.event.parking ? 25 : 0;
      result[ticket] += order.additionalTickets.adults * 90 + order.additionalTickets.students * 60;

      switch(order.purchases.merchandise) {
        case "Tshirt":
          result[ticket] += 40;
          break;
        case "Poster":
          result[ticket] += 15;
          break;
        case "Hat":
          result[ticket] += 30;
          break;
      }

      result[ticket] += order.purchases.donationAmount;
    }
  }
  
  return result;
}
