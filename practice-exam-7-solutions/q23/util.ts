///////////////////////////////////////////////////////////////////////////////
// States, events and the transition table
///////////////////////////////////////////////////////////////////////////////

export const states = ['created', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded'] as const;
export const events = ['pay', 'ship', 'deliver', 'cancel', 'refund'] as const;

export type State = typeof states[number];
export type OrderEvent = typeof events[number];

// transitions[state][event] is the state you move to, or undefined if the
// event is not allowed in that state.
export const transitions: Record<State, Partial<Record<OrderEvent, State>>> = {
  created: { pay: 'paid', cancel: 'cancelled' },
  paid: { ship: 'shipped', cancel: 'refunded' },
  shipped: { deliver: 'delivered' },
  delivered: { refund: 'refunded' },
  cancelled: {},
  refunded: {},
};
