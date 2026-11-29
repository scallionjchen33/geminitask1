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
  let result =  { standard: 0, deluxe: 0, suite: 0 };
  for (const booking of bookings) {
    if (!booking.confirmed) {
      continue;
    }
    const roomtype = booking.stay.roomType.toLowerCase();
    if (roomtype === "standard" || roomtype === "deluxe" || roomtype === "suite") {
      result[roomtype] += booking.occupants.adults + booking.occupants.children;
    }
  }
  return result;
}

export function totalRevenueByGuestTier(bookings: ResortBooking[]): RevenueByTier {
  let result = {basic: 0, silver: 0, gold: 0};
  for (const booking of bookings) {
    if (!booking.confirmed) {
      continue;
    }
    const tier = booking.guest.tier.toLowerCase();
    if (tier === 'basic' || tier === 'silver' || tier === 'gold') {
      let roomrate = 0;
      switch (booking.stay.roomType) {
        case "Standard":
          roomrate = 150;
          break;
        case "Deluxe":
          roomrate = 250;
          break;
        case "Suite":
          roomrate = 400;
          break;
      }
      result[tier] += roomrate * booking.stay.nights;
      if (booking.addons.breakfast) {
        result[tier] += ( booking.occupants.adults + booking.occupants.children) * 25;
      }
      if (booking.addons.spaPackage) {
        result[tier] += 100;
      }
      for (const exc of booking.addons.excursions) {
        switch (exc) {
          case "Hiking":
            result[tier] += 40;
            break;
          case "Snorkeling":
            result[tier] += 80;
            break;
          case "Safari":
            result[tier] += 150;
            break;
        }
      }
      result[tier] += booking.addons.charityDonation;
    }
  }
  return result;
}
