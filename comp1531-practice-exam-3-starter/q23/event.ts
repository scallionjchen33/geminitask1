export type TicketTier = 'General' | 'VIP' | 'Speaker';
export type WorkshopType = 'AI' | 'Cloud' | 'Cybersecurity';

export interface ConferenceRegistration {
  registrationId: number;
  confirmed: boolean;
  attendee: {
    name: string;
    ticketTier: TicketTier;
  };
  workshops: WorkshopType[];
  addOns: {
    networkingDinner: boolean;
    hotelBooking: boolean;
    donationAmount: number;
  };
}

export interface WorkshopCounts {
  ai: number;
  cloud: number;
  cybersecurity: number;
}

export interface RevenueByTier {
  general: number;
  vip: number;
  speaker: number;
}

export function totalWorkshopEnrollments(registrations: ConferenceRegistration[]): WorkshopCounts {
  // TODO: complete me
  return { ai: 0, cloud: 0, cybersecurity: 0 };
}

export function totalRevenueByTicketTier(registrations: ConferenceRegistration[]): RevenueByTier {
  // TODO: complete me
  return { general: 0, vip: 0, speaker: 0 };
}
