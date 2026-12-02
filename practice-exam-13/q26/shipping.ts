/**
 * The cost of shipping a parcel.
 *  - weightKg must be a number greater than 0, otherwise throws Error('Invalid weight')
 *  - parcels over 30 kg are not accepted, throws Error('Too heavy')
 *  - zone is 'local' ($5), 'national' ($10) or 'international' ($25), otherwise throws Error('Invalid zone')
 *  - parcels over 5 kg add $2 for every extra kilogram, rounded up (7.2 kg -> 3 extra kg -> $6)
 *  - express shipping costs 1.5 times as much, but is not available for 'international',
 *    which throws Error('Express not available')
 */
export function shippingCost(weightKg: number, zone: string, express: boolean): number {
  if (typeof weightKg !== 'number' || Number.isNaN(weightKg) || weightKg <= 0) {
    throw new Error('Invalid weight');
  }
  if (weightKg > 30) {
    throw new Error('Too heavy');
  }

  let cost: number;
  switch (zone) {
    case 'local':
      cost = 5;
      break;
    case 'national':
      cost = 10;
      break;
    case 'international':
      cost = 25;
      break;
    default:
      throw new Error('Invalid zone');
  }

  if (weightKg > 5) {
    cost += Math.ceil(weightKg - 5) * 2;
  }

  if (express) {
    if (zone === 'international') {
      throw new Error('Express not available');
    }
    cost *= 1.5;
  }

  return cost;
}
