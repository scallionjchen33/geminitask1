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
  const result: ZoneCount = { north: 0, south: 0, west: 0 };
  for (const o of orders) {
    if (o.status === 'delivered') {
      result[o.delivery.zone]++;
    }
  }
  return result;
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
  const BASE_FEE = 5;
  const PER_KM = 1.5;
  const RAIN_MULTIPLIER = 1.2;
  const CAR_BONUS = 2;

  const result: EarningsByDriver = {};
  for (const o of orders) {
    if (o.status !== 'delivered') {
      continue;
    }
    let fee = BASE_FEE + PER_KM * o.delivery.distanceKm;
    if (o.delivery.raining) {
      fee *= RAIN_MULTIPLIER;
    }
    const earnings = fee + (o.driver.vehicle === 'car' ? CAR_BONUS : 0) + o.payment.tip;
    result[o.driver.name] = (result[o.driver.name] ?? 0) + earnings;
  }
  return result;
}
