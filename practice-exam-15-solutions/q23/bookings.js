const STATUSES = ['requested', 'confirmed', 'cancelled', 'completed'];

const transitions = {
  requested: {
    PAYMENT_RECEIVED: 'confirmed',
    CANCEL: 'cancelled',
  },
  confirmed: {
    CANCEL: 'cancelled',
    MARK_COMPLETED: 'completed',
  },
};

export function transitionBooking(booking, event) {
  const nextStatus = transitions[booking.status]?.[event];
  if (!nextStatus) throw new Error('INVALID_TRANSITION');
  return { ...booking, status: nextStatus };
}

export function countBookingStatuses(bookings) {
  const counts = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  for (const booking of bookings) {
    if (Object.hasOwn(counts, booking.status)) counts[booking.status] += 1;
  }
  return counts;
}
