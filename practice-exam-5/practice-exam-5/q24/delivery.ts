///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

type OrderStatus = 'delivered' | 'cancelled' | 'pending';
type Vehicle = 'bike' | 'car' | 'scooter';
type Zone = 'north' | 'south' | 'west';
type PromoCode = 'FREEDEL' | 'NONE';

export interface Order {
  orderId: number;
  status: OrderStatus;
  driver: {
    name: string;
    vehicle: Vehicle;
  };
  delivery: {
    zone: Zone;
    distanceKm: number;
    raining: boolean;
  };
  payment: {
    tip: number;
    promoCode: PromoCode;
  };
}

///////////////////////////////////////////////////////////////////////////////
// Helper Types
///////////////////////////////////////////////////////////////////////////////

interface ZoneCount {
  north: number;
  south: number;
  west: number;
}

// Maps a driver's name to their total earnings
type EarningsByDriver = Record<string, number>;

///////////////////////////////////////////////////////////////////////////////
// Sample Order Data
///////////////////////////////////////////////////////////////////////////////

const orders: Order[] = [
  {
    orderId: 9001,
    status: 'delivered',
    driver: { name: 'Jo', vehicle: 'bike' },
    delivery: { zone: 'north', distanceKm: 4, raining: true },
    payment: { tip: 3, promoCode: 'FREEDEL' },
  },
];

///////////////////////////////////////////////////////////////////////////////
// Functions to Implement
///////////////////////////////////////////////////////////////////////////////

/**
 * Number of DELIVERED orders in each zone.
 * Cancelled and pending orders are ignored.
 *
 * @param {Order[]} orders
 * @returns {ZoneCount}
 */
export function deliveredPerZone(orders: Order[]): ZoneCount {
  // TODO: complete me!
  return { north: -1, south: -1, west: -1 };
}

/**
 * Total earnings for each driver, using only DELIVERED orders.
 * A driver only appears in the result if they have at least one delivered order.
 * See the exam paper for how a single order's earnings are calculated.
 *
 * @param {Order[]} orders
 * @returns {EarningsByDriver}
 */
export function earningsByDriver(orders: Order[]): EarningsByDriver {
  // TODO: complete me!
  return {};
}
