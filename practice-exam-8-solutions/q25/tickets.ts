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
  if (!isValidUserId(userId)) {
    return err('INVALID_USER', 'userid is missing or not valid');
  }
  if (typeof title !== 'string' || title.length === 0 || title.length > 50) {
    return err('INVALID_TITLE', 'Title must be between 1 and 50 characters');
  }
  const ticket: Ticket = {
    ticketId: nextTicketId++,
    title,
    description,
    status: 'open',
    ownerId: userId,
  };
  tickets.push(ticket);
  return { ticketId: ticket.ticketId };
}

/**
 * Lists tickets in ticketId order. A 'customer' only sees the tickets they own; an 'agent' sees every ticket.
 * If `status` is given only tickets with that status are returned.
 * Errors (in order): INVALID_USER, INVALID_ROLE (not 'agent' or 'customer'), INVALID_STATUS (given but not a valid status)
 */
export function listTickets(userId: number, role: string | undefined, status?: string): { tickets: TicketSummary[] } | ErrorObject {
  if (!isValidUserId(userId)) {
    return err('INVALID_USER', 'userid is missing or not valid');
  }
  if (!isValidRole(role)) {
    return err('INVALID_ROLE', "role must be 'agent' or 'customer'");
  }
  if (status !== undefined && !statuses.includes(status as Status)) {
    return err('INVALID_STATUS', 'status is not valid');
  }

  const visible = tickets
    .filter(t => role === 'agent' || t.ownerId === userId)
    .filter(t => status === undefined || t.status === status)
    .map(t => ({ ticketId: t.ticketId, title: t.title, status: t.status }));
  return { tickets: visible };
}

/**
 * Assigns a ticket to the agent `agentId` and sets its status to 'assigned'. Only agents may do this.
 * Errors (in order): INVALID_USER, INVALID_ROLE (role is not 'agent'), INVALID_TICKET (no such ticket),
 * INVALID_AGENT (agentId is not a valid user id), INVALID_STATE (the ticket is already closed)
 */
export function assignTicket(userId: number, role: string | undefined, ticketId: number, agentId: number): Record<string, never> | ErrorObject {
  if (!isValidUserId(userId)) {
    return err('INVALID_USER', 'userid is missing or not valid');
  }
  if (role !== 'agent') {
    return err('INVALID_ROLE', 'Only agents can assign tickets');
  }
  const ticket = findTicket(ticketId);
  if (!ticket) {
    return err('INVALID_TICKET', 'Ticket does not exist');
  }
  if (!isValidUserId(agentId)) {
    return err('INVALID_AGENT', 'agentId is not valid');
  }
  if (ticket.status === 'closed') {
    return err('INVALID_STATE', 'A closed ticket cannot be assigned');
  }
  ticket.agentId = agentId;
  ticket.status = 'assigned';
  return {};
}

/**
 * Closes a ticket. An 'agent' can close any ticket; a 'customer' can only close a ticket they own.
 * Errors (in order): INVALID_USER, INVALID_ROLE (not 'agent' or 'customer'), INVALID_TICKET (no such ticket),
 * NOT_OWNER (a customer who doesn't own the ticket), INVALID_STATE (already closed)
 */
export function closeTicket(userId: number, role: string | undefined, ticketId: number): Record<string, never> | ErrorObject {
  if (!isValidUserId(userId)) {
    return err('INVALID_USER', 'userid is missing or not valid');
  }
  if (!isValidRole(role)) {
    return err('INVALID_ROLE', "role must be 'agent' or 'customer'");
  }
  const ticket = findTicket(ticketId);
  if (!ticket) {
    return err('INVALID_TICKET', 'Ticket does not exist');
  }
  if (role === 'customer' && ticket.ownerId !== userId) {
    return err('NOT_OWNER', 'Customers can only close their own tickets');
  }
  if (ticket.status === 'closed') {
    return err('INVALID_STATE', 'Ticket is already closed');
  }
  ticket.status = 'closed';
  return {};
}
