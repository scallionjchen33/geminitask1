import { describe, test, expect, beforeEach } from 'vitest';
import { clear, createTicket, listTickets, assignTicket, closeTicket } from './tickets.ts';

beforeEach(() => {
  clear();
});

describe('createTicket', () => {
  test('success returns incrementing ids', () => {
    expect(createTicket(1, 'Printer broken', 'It jams')).toStrictEqual({ ticketId: 1 });
    expect(createTicket(2, 'Wifi', '')).toStrictEqual({ ticketId: 2 });
  });
  test.each([[0], [-3], [1.5], [NaN]])('invalid user %s', userId => {
    expect(createTicket(userId, 'Title', 'd')).toStrictEqual(expect.objectContaining({ error: 'INVALID_USER' }));
  });
  test.each([[''], ['x'.repeat(51)]])('invalid title %j', title => {
    expect(createTicket(1, title, 'd')).toStrictEqual(expect.objectContaining({ error: 'INVALID_TITLE' }));
  });
  test('a 50 character title is fine', () => {
    expect(createTicket(1, 'x'.repeat(50), 'd')).toStrictEqual({ ticketId: 1 });
  });
  test('user is checked before title', () => {
    expect(createTicket(NaN, '', 'd')).toStrictEqual(expect.objectContaining({ error: 'INVALID_USER' }));
  });
});

describe('listTickets', () => {
  beforeEach(() => {
    createTicket(1, 'A', 'a'); // 1 owned by 1
    createTicket(2, 'B', 'b'); // 2 owned by 2
    createTicket(1, 'C', 'c'); // 3 owned by 1
    assignTicket(9, 'agent', 3, 9);
  });

  test('a customer only sees their own tickets', () => {
    expect(listTickets(1, 'customer')).toStrictEqual({
      tickets: [{ ticketId: 1, title: 'A', status: 'open' }, { ticketId: 3, title: 'C', status: 'assigned' }],
    });
    expect(listTickets(2, 'customer')).toStrictEqual({ tickets: [{ ticketId: 2, title: 'B', status: 'open' }] });
  });
  test('an agent sees everything', () => {
    expect((listTickets(9, 'agent') as { tickets: unknown[] }).tickets).toHaveLength(3);
  });
  test('filter by status', () => {
    expect(listTickets(9, 'agent', 'assigned')).toStrictEqual({ tickets: [{ ticketId: 3, title: 'C', status: 'assigned' }] });
    expect(listTickets(1, 'customer', 'open')).toStrictEqual({ tickets: [{ ticketId: 1, title: 'A', status: 'open' }] });
    expect(listTickets(9, 'agent', 'closed')).toStrictEqual({ tickets: [] });
  });
  test('errors', () => {
    expect(listTickets(0, 'agent')).toStrictEqual(expect.objectContaining({ error: 'INVALID_USER' }));
    expect(listTickets(1, 'admin')).toStrictEqual(expect.objectContaining({ error: 'INVALID_ROLE' }));
    expect(listTickets(1, undefined)).toStrictEqual(expect.objectContaining({ error: 'INVALID_ROLE' }));
    expect(listTickets(1, 'agent', 'done')).toStrictEqual(expect.objectContaining({ error: 'INVALID_STATUS' }));
  });
});

describe('assignTicket', () => {
  beforeEach(() => {
    createTicket(1, 'A', 'a');
  });

  test('success changes the status', () => {
    expect(assignTicket(9, 'agent', 1, 9)).toStrictEqual({});
    expect(listTickets(9, 'agent', 'assigned')).toStrictEqual({ tickets: [{ ticketId: 1, title: 'A', status: 'assigned' }] });
  });
  test('can be re-assigned to another agent', () => {
    expect(assignTicket(9, 'agent', 1, 9)).toStrictEqual({});
    expect(assignTicket(9, 'agent', 1, 10)).toStrictEqual({});
  });
  test('errors in order', () => {
    expect(assignTicket(NaN, 'customer', 99, 0)).toStrictEqual(expect.objectContaining({ error: 'INVALID_USER' }));
    expect(assignTicket(1, 'customer', 99, 0)).toStrictEqual(expect.objectContaining({ error: 'INVALID_ROLE' }));
    expect(assignTicket(1, undefined, 1, 9)).toStrictEqual(expect.objectContaining({ error: 'INVALID_ROLE' }));
    expect(assignTicket(9, 'agent', 99, 0)).toStrictEqual(expect.objectContaining({ error: 'INVALID_TICKET' }));
    expect(assignTicket(9, 'agent', 1, 0)).toStrictEqual(expect.objectContaining({ error: 'INVALID_AGENT' }));
    expect(assignTicket(9, 'agent', 1, NaN)).toStrictEqual(expect.objectContaining({ error: 'INVALID_AGENT' }));
  });
  test('closed tickets cannot be assigned', () => {
    closeTicket(9, 'agent', 1);
    expect(assignTicket(9, 'agent', 1, 9)).toStrictEqual(expect.objectContaining({ error: 'INVALID_STATE' }));
  });
});

describe('closeTicket', () => {
  beforeEach(() => {
    createTicket(1, 'A', 'a');
  });

  test('owner can close', () => {
    expect(closeTicket(1, 'customer', 1)).toStrictEqual({});
    expect(listTickets(1, 'customer', 'closed')).toStrictEqual({ tickets: [{ ticketId: 1, title: 'A', status: 'closed' }] });
  });
  test('any agent can close', () => {
    expect(closeTicket(9, 'agent', 1)).toStrictEqual({});
  });
  test('another customer cannot', () => {
    expect(closeTicket(2, 'customer', 1)).toStrictEqual(expect.objectContaining({ error: 'NOT_OWNER' }));
  });
  test('closing twice is an error', () => {
    closeTicket(1, 'customer', 1);
    expect(closeTicket(1, 'customer', 1)).toStrictEqual(expect.objectContaining({ error: 'INVALID_STATE' }));
  });
  test('errors in order', () => {
    expect(closeTicket(0, 'agent', 1)).toStrictEqual(expect.objectContaining({ error: 'INVALID_USER' }));
    expect(closeTicket(1, 'boss', 1)).toStrictEqual(expect.objectContaining({ error: 'INVALID_ROLE' }));
    expect(closeTicket(1, 'customer', 99)).toStrictEqual(expect.objectContaining({ error: 'INVALID_TICKET' }));
  });
  test('not-owner is reported before already-closed', () => {
    closeTicket(1, 'customer', 1);
    expect(closeTicket(2, 'customer', 1)).toStrictEqual(expect.objectContaining({ error: 'NOT_OWNER' }));
  });
});
