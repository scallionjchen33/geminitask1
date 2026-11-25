export type RoomType = 'Standard' | 'Deluxe' | 'Suite';
export type GuestTier = 'Basic' | 'Silver' | 'Gold';
export type Excursion = 'Snorkeling' | 'Hiking' | 'Safari';

export interface ResortBooking {
  bookingId: number;
  confirmed: boolean;
  guest: {
    fullName: string;
    tier: GuestTier;
  };
  stay: {
    roomType: RoomType;
    nights: number;
  };
  occupants: {
    adults: number;
    children: number;
  };
  addons: {
    breakfast: boolean;
    spaPackage: boolean;
    excursions: Excursion[];
    charityDonation: number;
  };
}

export interface GuestCountByRoom {
  standard: number;
  deluxe: number;
  suite: number;
}

export interface RevenueByTier {
  basic: number;
  silver: number;
  gold: number;
}

export function totalOccupantsByRoomType(bookings: ResortBooking[]): GuestCountByRoom {
  return { standard: -1, deluxe: -1, suite: -1 };
}

export function totalRevenueByGuestTier(bookings: ResortBooking[]): RevenueByTier {
  return { basic: -1, silver: -1, gold: -1 };
}
