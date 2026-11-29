import { describe, test, expect } from 'vitest';
import { replay } from '../replay';

describe('replay()', () => {
  test('no events leaves the order in its start state', () => {
    expect(replay([])).toStrictEqual({ finalState: 'created', applied: [], skipped: [] });
    expect(replay([], 'paid')).toStrictEqual({ finalState: 'paid', applied: [], skipped: [] });
  });

  test('the happy path', () => {
    expect(replay(['pay', 'ship', 'deliver'])).toStrictEqual({
      finalState: 'delivered',
      applied: ['pay', 'ship', 'deliver'],
      skipped: [],
    });
  });

  test('invalid events are skipped with a reason, and replay carries on', () => {
    expect(replay(['ship', 'pay', 'pay', 'ship'])).toStrictEqual({
      finalState: 'shipped',
      applied: ['pay', 'ship'],
      skipped: [
        { event: 'ship', reason: "Cannot 'ship' an order that is 'created'." },
        { event: 'pay', reason: "Cannot 'pay' an order that is 'paid'." },
      ],
    });
  });

  test('unknown events are skipped too', () => {
    expect(replay(['pay', 'dance'])).toStrictEqual({
      finalState: 'paid',
      applied: ['pay'],
      skipped: [{ event: 'dance', reason: "Unknown event 'dance'." }],
    });
  });

  test('a finished order (cancelled/refunded) skips everything', () => {
    const result = replay(['cancel', 'pay', 'ship']);
    expect(result.finalState).toBe('cancelled');
    expect(result.applied).toStrictEqual(['cancel']);
    expect(result.skipped.map(s => s.event)).toStrictEqual(['pay', 'ship']);
  });

  test('replay can start from another state', () => {
    expect(replay(['deliver', 'refund'], 'shipped')).toStrictEqual({
      finalState: 'refunded',
      applied: ['deliver', 'refund'],
      skipped: [],
    });
  });

  test('applied and skipped keep input order', () => {
    const result = replay(['refund', 'pay', 'cancel', 'refund']);
    expect(result.applied).toStrictEqual(['pay', 'cancel']);
    expect(result.finalState).toBe('refunded');
    expect(result.skipped.map(s => s.event)).toStrictEqual(['refund', 'refund']);
  });
});
