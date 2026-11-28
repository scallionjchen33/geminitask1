///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export type ItemType = 'book' | 'dvd' | 'laptop';

export interface Member {
  tier: 'standard' | 'premium';
  hasWaiver: boolean;
}

export type FineResult =
  | { fine: number }
  | { error: string };

///////////////////////////////////////////////////////////////////////////////
// Data
///////////////////////////////////////////////////////////////////////////////

const sampleMember: Member = {
  tier: 'standard',
  hasWaiver: false,
};

///////////////////////////////////////////////////////////////////////////////
// Function
///////////////////////////////////////////////////////////////////////////////

export function calculateFine(itemType: ItemType, daysLate: number, member: Member): FineResult {
  if (!Number.isInteger(daysLate) || daysLate < 0) {
    return { error: 'Invalid number of days late' };
  }

  // Nothing to pay if the item is on time, or the member has a waiver
  if (daysLate === 0 || member.hasWaiver) {
    return { fine: 0 };
  }

  let rate: number;
  if (itemType === 'book') {
    rate = 0.5;
  } else if (itemType === 'dvd') {
    rate = 1;
  } else {
    rate = 5;
  }

  let fine = daysLate * rate;

  if (member.tier === 'premium') {
    fine = fine * 0.5;
  }

  const cap = itemType === 'laptop' ? 100 : 20;
  if (fine > cap) {
    fine = cap;
  }

  return { fine };
}
