import { describe, test, expect } from 'vitest';
import { nextState } from '../transition';

describe('nextState', () => {
  test.each([
    ['created', 'pay', 'paid'],
    ['created', 'cancel', 'cancelled'],
    ['paid', 'ship', 'shipped'],
    ['paid', 'cancel', 'refunded'],
    ['shipped', 'deliver', 'delivered'],
    ['delivered', 'refund', 'refunded'],
  ])('%s + %s => %s', (state, event, expected) => {
    expect(nextState(state, event)).toBe(expected);
  });

  test.each([
    ['created', 'ship'],
    ['created', 'deliver'],
    ['paid', 'pay'],
    ['paid', 'refund'],
    ['shipped', 'cancel'],
    ['shipped', 'refund'],
    ['delivered', 'cancel'],
    ['cancelled', 'pay'],
    ['refunded', 'refund'],
  ])('error - cannot %s an order that is %s', (state, event) => {
    expect(() => nextState(state, event)).toThrow(`Cannot '${event}' an order that is '${state}'.`);
  });

  test('error - unknown state', () => {
    expect(() => nextState('lost', 'pay')).toThrow("Unknown state 'lost'.");
  });

  test('error - unknown event', () => {
    expect(() => nextState('created', 'explode')).toThrow("Unknown event 'explode'.");
  });

  test('error order - unknown state is reported before unknown event', () => {
    expect(() => nextState('lost', 'explode')).toThrow("Unknown state 'lost'.");
  });

  test('error order - unknown event is reported before an invalid transition', () => {
    expect(() => nextState('cancelled', 'explode')).toThrow("Unknown event 'explode'.");
  });

  test('state names are case-sensitive', () => {
    expect(() => nextState('Created', 'pay')).toThrow("Unknown state 'Created'.");
    expect(() => nextState('created', 'PAY')).toThrow("Unknown event 'PAY'.");
  });
});
