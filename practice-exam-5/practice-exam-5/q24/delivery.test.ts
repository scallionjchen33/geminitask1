import { describe, test, expect } from 'vitest';
import { Order, deliveredPerZone, earningsByDriver } from './delivery';

const base: Order = {
  orderId: 1,
  status: 'delivered',
  driver: { name: 'Jo', vehicle: 'bike' },
  delivery: { zone: 'north', distanceKm: 0, raining: false },
  payment: { tip: 0, promoCode: 'NONE' },
};

type Over = {
  status?: Order['status']; driver?: string; vehicle?: Order['driver']['vehicle'];
  zone?: Order['delivery']['zone']; km?: number; rain?: boolean; tip?: number; promo?: Order['payment']['promoCode'];
};
const make = (o: Over = {}): Order => ({
  ...base,
  status: o.status ?? 'delivered',
  driver: { name: o.driver ?? 'Jo', vehicle: o.vehicle ?? 'bike' },
  delivery: { zone: o.zone ?? 'north', distanceKm: o.km ?? 0, raining: o.rain ?? false },
  payment: { tip: o.tip ?? 0, promoCode: o.promo ?? 'NONE' },
});

describe('deliveredPerZone', () => {
  test('no orders', () => {
    expect(deliveredPerZone([])).toStrictEqual({ north: 0, south: 0, west: 0 });
  });

  test('counts delivered orders per zone', () => {
    expect(deliveredPerZone([
      make(), make({ zone: 'south' }), make({ zone: 'south' }), make({ zone: 'west' }),
    ])).toStrictEqual({ north: 1, south: 2, west: 1 });
  });

  test('ignores cancelled and pending orders', () => {
    expect(deliveredPerZone([
      make({ status: 'cancelled' }),
      make({ status: 'pending', zone: 'west' }),
      make({ zone: 'west' }),
    ])).toStrictEqual({ north: 0, south: 0, west: 1 });
  });
});

describe('earningsByDriver', () => {
  test('no orders', () => {
    expect(earningsByDriver([])).toStrictEqual({});
  });

  test('base fee plus per-km for a bike', () => {
    // 5 + 1.5 * 4 = 11
    expect(earningsByDriver([make({ km: 4 })])['Jo']).toBeCloseTo(11, 2);
  });

  test('rain multiplies the fee only (not the tip)', () => {
    // fee (5 + 1.5*4) * 1.2 = 13.2, + tip 3 = 16.2
    expect(earningsByDriver([make({ km: 4, rain: true, tip: 3 })])['Jo']).toBeCloseTo(16.2, 2);
  });

  test('car drivers get a flat $2 bonus (not multiplied by rain)', () => {
    // fee 5 * 1.2 = 6, + 2 bonus = 8
    expect(earningsByDriver([make({ vehicle: 'car', rain: true })])['Jo']).toBeCloseTo(8, 2);
  });

  test('promo codes do not change what the driver earns', () => {
    expect(earningsByDriver([make({ promo: 'FREEDEL' })])['Jo']).toBeCloseTo(5, 2);
  });

  test('earnings are summed per driver', () => {
    const result = earningsByDriver([
      make({ driver: 'Jo', km: 2 }),         // 8
      make({ driver: 'Sam', tip: 4 }),       // 9
      make({ driver: 'Jo', km: 2, tip: 1 }), // 9
    ]);
    expect(Object.keys(result).sort()).toStrictEqual(['Jo', 'Sam']);
    expect(result['Jo']).toBeCloseTo(17, 2);
    expect(result['Sam']).toBeCloseTo(9, 2);
  });

  test('ignores cancelled and pending, and drivers with no delivered orders do not appear', () => {
    const result = earningsByDriver([
      make({ driver: 'Ghost', status: 'cancelled', tip: 50 }),
      make({ driver: 'Wait', status: 'pending' }),
      make({ driver: 'Jo' }),
    ]);
    expect(Object.keys(result)).toStrictEqual(['Jo']);
  });
});
