import test from 'node:test';
import assert from 'node:assert/strict';
import { transitionBooking, countBookingStatuses } from './bookings.js';

test('booking transitions return a new object', () => {
  const booking = { id: 7, status: 'requested' };
  const confirmed = transitionBooking(booking, 'PAYMENT_RECEIVED');
  assert.deepEqual(confirmed, { id: 7, status: 'confirmed' });
  assert.deepEqual(booking, { id: 7, status: 'requested' });
});

test('only allowed transitions are accepted', () => {
  assert.throws(
    () => transitionBooking({ status: 'completed' }, 'CANCEL'),
    { message: 'INVALID_TRANSITION' },
  );
  assert.throws(
    () => transitionBooking({ status: 'unknown' }, 'CANCEL'),
    { message: 'INVALID_TRANSITION' },
  );
});

test('status counts include zero-valued statuses', () => {
  assert.deepEqual(countBookingStatuses([
    { status: 'confirmed' },
    { status: 'cancelled' },
    { status: 'confirmed' },
  ]), { requested: 0, confirmed: 2, cancelled: 1, completed: 0 });
});
