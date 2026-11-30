///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export type Status = 'open' | 'assigned' | 'closed';

export interface Ticket {
  ticketId: number;
  title: string;
  description: string;
  status: Status;
  ownerId: number;
  agentId?: number;
}

export interface ErrorObject {
  error: string;
  message: string;
}

export interface TicketSummary {
  ticketId: number;
  title: string;
  status: Status;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data and helpers (done for you)
///////////////////////////////////////////////////////////////////////////////

let tickets: Ticket[] = [];
let nextTicketId = 1;

const statuses: Status[] = ['open', 'assigned', 'closed'];

const err = (error: string, message: string): ErrorObject => ({ error, message });

// A user id is a positive whole number. The server turns a missing header into NaN.
const isValidUserId = (userId: number): boolean => Number.isInteger(userId) && userId > 0;

const isValidRole = (role: string | undefined): boolean => role === 'agent' || role === 'customer';

const findTicket = (ticketId: number): Ticket | undefined => tickets.find(t => t.ticketId === ticketId);

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

export function clear(): Record<string, never> {
  tickets = [];
  nextTicketId = 1;
  return {};
}

/**
 * Creates a new ticket owned by `userId` with status 'open'.
 * Errors (checked in this order): INVALID_USER, INVALID_TITLE (not a string, empty, or longer than 50 characters)
 */
export function createTicket(userId: number, title: string, description: string): { ticketId: number } | ErrorObject {
// TODO: complete me!
return { ticketId: -1 };
}

/**
 * Lists tickets in ticketId order. A 'customer' only sees the tickets they own; an 'agent' sees every ticket.
 * If `status` is given only tickets with that status are returned.
 * Errors (in order): INVALID_USER, INVALID_ROLE (not 'agent' or 'customer'), INVALID_STATUS (given but not a valid status)
 */
export function listTickets(userId: number, role: string | undefined, status?: string): { tickets: TicketSummary[] } | ErrorObject {
// TODO: complete me!
return { tickets: [] };
}

/**
 * Assigns a ticket to the agent `agentId` and sets its status to 'assigned'. Only agents may do this.
 * Errors (in order): INVALID_USER, INVALID_ROLE (role is not 'agent'), INVALID_TICKET (no such ticket),
 * INVALID_AGENT (agentId is not a valid user id), INVALID_STATE (the ticket is already closed)
 */
export function assignTicket(userId: number, role: string | undefined, ticketId: number, agentId: number): Record<string, never> | ErrorObject {
// TODO: complete me!
return {};
}

/**
 * Closes a ticket. An 'agent' can close any ticket; a 'customer' can only close a ticket they own.
 * Errors (in order): INVALID_USER, INVALID_ROLE (not 'agent' or 'customer'), INVALID_TICKET (no such ticket),
 * NOT_OWNER (a customer who doesn't own the ticket), INVALID_STATE (already closed)
 */
export function closeTicket(userId: number, role: string | undefined, ticketId: number): Record<string, never> | ErrorObject {
// TODO: complete me!
return {};
}
