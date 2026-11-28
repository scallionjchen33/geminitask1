///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export interface Lot {
  lotId: number;
  name: string;
  spaces: number;
  hourlyRate: number;
}

export interface Ticket {
  ticketId: number;
  lotId: number;
  plate: string;
}

export interface LotSummary extends Lot {
  occupied: number;
  free: number;
}

export interface ErrorObject {
  error: string;
  message: string;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data
///////////////////////////////////////////////////////////////////////////////

const lots: Lot[] = [];
// Active tickets only: a ticket is deleted when its car exits
const tickets: Ticket[] = [];
let nextLotId = 1;
let nextTicketId = 1;

// Plates are 1-8 uppercase letters/digits
const plateRegex = /^[A-Z0-9]{1,8}$/;

const err = (error: string, message: string): ErrorObject => ({ error, message });

const occupiedCount = (lotId: number): number => tickets.filter(t => t.lotId === lotId).length;

const summarise = (lot: Lot): LotSummary => {
  const occupied = occupiedCount(lot.lotId);
  return { ...lot, occupied, free: lot.spaces - occupied };
};

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

export function lotAdd(
  name: string, spaces: number, hourlyRate: number
): { lotId: number } | ErrorObject {
  if (!name || name.length > 30) {
    return err('INVALID_NAME', 'Name must be 1-30 characters');
  }
  if (!Number.isInteger(spaces) || spaces < 1 || spaces > 500) {
    return err('INVALID_SPACES', 'Spaces must be an integer between 1 and 500');
  }
  if (typeof hourlyRate !== 'number' || hourlyRate <= 0 || hourlyRate > 50) {
    return err('INVALID_RATE', 'Rate must be a number greater than 0 and at most 50');
  }
  if (lots.find(l => l.name.toLowerCase() === name.toLowerCase())) {
    return err('INVALID_LOT', `A lot named '${name}' already exists`);
  }

  const lotId = nextLotId++;
  lots.push({ lotId, name, spaces, hourlyRate });
  return { lotId };
}

/**
 * Search lots (creation order). All provided filters must match.
 *  - name: case-insensitive substring match
 *  - minFree: lots with at least this many free spaces
 *  - maxRate: lots with hourlyRate <= maxRate
 * *! Hint: each filter can be undefined. minFree and maxRate are already numbers
 * (but may be NaN if the client sent rubbish).
 */
export function lotSearch(
  name?: string, minFree?: number, maxRate?: number
): { lots: LotSummary[] } | ErrorObject {
  if (minFree !== undefined && (Number.isNaN(minFree) || minFree < 0)) {
    return err('INVALID_MIN_FREE', 'minFree must be a number >= 0');
  }
  if (maxRate !== undefined && (Number.isNaN(maxRate) || maxRate <= 0)) {
    return err('INVALID_MAX_RATE', 'maxRate must be a number > 0');
  }

  const result = lots
    .map(summarise)
    .filter(l =>
      (name === undefined || l.name.toLowerCase().includes(name.toLowerCase())) &&
      (minFree === undefined || l.free >= minFree) &&
      (maxRate === undefined || l.hourlyRate <= maxRate)
    );
  return { lots: result };
}

/**
 * A car enters a lot. Returns a ticket id. Ticket ids start at 1 and are never reused.
 */
export function lotEnter(
  lotId: number, plate: string
): { ticketId: number } | ErrorObject {
  const lot = lots.find(l => l.lotId === lotId);
  if (!lot) {
    return err('INVALID_LOT_ID', `Lot ${lotId} does not exist`);
  }
  if (typeof plate !== 'string' || !plateRegex.test(plate)) {
    return err('INVALID_PLATE', 'Plate must be 1-8 uppercase letters or digits');
  }
  if (tickets.find(t => t.plate === plate)) {
    return err('ALREADY_PARKED', `${plate} is already parked`);
  }
  if (occupiedCount(lotId) >= lot.spaces) {
    return err('LOT_FULL', `${lot.name} is full`);
  }

  const ticketId = nextTicketId++;
  tickets.push({ ticketId, lotId, plate });
  return { ticketId };
}

/**
 * A car leaves. The ticket is used up, the space is freed, and the fee is returned
 * (fee = hours x the lot's hourly rate).
 */
export function ticketExit(
  ticketId: number, hours: number
): { fee: number } | ErrorObject {
  const index = tickets.findIndex(t => t.ticketId === ticketId);
  if (index === -1) {
    return err('INVALID_TICKET_ID', `Ticket ${ticketId} does not exist or was already used`);
  }
  if (!Number.isInteger(hours) || hours < 1 || hours > 72) {
    return err('INVALID_HOURS', 'Hours must be an integer between 1 and 72');
  }

  const ticket = tickets[index] as Ticket;
  const lot = lots.find(l => l.lotId === ticket.lotId) as Lot;
  tickets.splice(index, 1);
  return { fee: hours * lot.hourlyRate };
}

/**
 * Remove a lot. Only an 'admin' may do this, and only when no cars are parked in it.
 * @param role - value of the `role` header (may be undefined if not sent)
 */
export function lotRemove(
  role: string | undefined, lotId: number
): Record<string, never> | ErrorObject {
  if (role !== 'admin') {
    return err('INVALID_ROLE', "Only an 'admin' can remove lots");
  }
  const index = lots.findIndex(l => l.lotId === lotId);
  if (index === -1) {
    return err('INVALID_LOT_ID', `Lot ${lotId} does not exist`);
  }
  if (occupiedCount(lotId) > 0) {
    return err('LOT_IN_USE', 'Cars are still parked in this lot');
  }
  lots.splice(index, 1);
  return {};
}

export function clear() {
  lots.length = 0;
  tickets.length = 0;
  nextLotId = 1;
  nextTicketId = 1;
  return {};
}
