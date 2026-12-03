export type Vehicle = 'car' | 'motorbike' | 'truck';

/**
 * Calculates the parking fee in dollars.
 *
 * Rules:
 *  - minutes must be a whole number from 0 to 1440 (24 hours), otherwise throw
 *    'Invalid minutes' (negative or not an integer) or 'Maximum stay is 24 hours'.
 *  - vehicle must be 'car', 'motorbike' or 'truck', otherwise throw 'Invalid vehicle'.
 *  - The first 15 minutes are free.
 *  - After that, parking is charged per hour, with any part-hour rounded UP:
 *      car $4/hour, motorbike $2/hour, truck $8/hour.
 *  - The charge is capped per stay at: car $30, motorbike $15, truck $50.
 *  - Permit holders (hasPermit = true) pay half the (capped) charge, except
 *    trucks, which never get a discount.
 */
export function parkingFee(minutes: number, vehicle: Vehicle, hasPermit: boolean): number {
  if (!Number.isInteger(minutes) || minutes < 0) {
    throw new Error('Invalid minutes');
  }
  if (minutes > 1440) {
    throw new Error('Maximum stay is 24 hours');
  }

  let rate: number;
  let cap: number;
  if (vehicle === 'car') {
    rate = 4;
    cap = 30;
  } else if (vehicle === 'motorbike') {
    rate = 2;
    cap = 15;
  } else if (vehicle === 'truck') {
    rate = 8;
    cap = 50;
  } else {
    throw new Error('Invalid vehicle');
  }

  if (minutes <= 15) {
    return 0;
  }

  const hours = Math.ceil(minutes / 60);
  let fee = Math.min(hours * rate, cap);
  if (hasPermit && vehicle !== 'truck') {
    fee = fee / 2;
  }
  return fee;
}
