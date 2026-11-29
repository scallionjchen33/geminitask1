///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export interface Parcel {
  weightKg: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  destination: 'domestic' | 'international';
  express: boolean;
  fragile: boolean;
}

export type Quote =
  | { status: 'ok'; price: number }
  | { status: 'rejected'; reason: string };

///////////////////////////////////////////////////////////////////////////////
// Data
///////////////////////////////////////////////////////////////////////////////

const sampleParcel: Parcel = {
  weightKg: 2,
  lengthCm: 30,
  widthCm: 20,
  heightCm: 10,
  destination: 'domestic',
  express: false,
  fragile: false,
};

///////////////////////////////////////////////////////////////////////////////
// Function
///////////////////////////////////////////////////////////////////////////////

export function quoteParcel(parcel: Parcel): Quote {
  const { weightKg, lengthCm, widthCm, heightCm, destination, express, fragile } = parcel;
  const volume = lengthCm * widthCm * heightCm;

  // Basic validity
  if (weightKg <= 0 || volume <= 0) {
    return { status: 'rejected', reason: 'Invalid weight or dimensions' };
  }

  // Size and weight limits
  if (weightKg > 30) {
    return { status: 'rejected', reason: 'Parcel too heavy' };
  }
  if (Math.max(lengthCm, widthCm, heightCm) > 150) {
    return { status: 'rejected', reason: 'Parcel too large' };
  }

  // Express is domestic-only
  if (express && destination === 'international') {
    return { status: 'rejected', reason: 'Express not available internationally' };
  }

  // Base price
  let price = destination === 'domestic' ? 8 : 25;

  // Weight surcharge
  if (weightKg > 10) {
    price += 10;
  } else if (weightKg > 5) {
    price += 5;
  }

  // Bulky surcharge
  if (volume > 100000) {
    price += 7;
  }

  if (fragile) {
    price += 6;
  }

  if (express) {
    price *= 1.5;
  }

  return { status: 'ok', price };
}
