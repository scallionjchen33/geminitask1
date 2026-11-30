///////////////////////////////////////////////////////////////////////////////
// Interfaces
///////////////////////////////////////////////////////////////////////////////

// A time range measured in minutes since midnight. It includes `start` but NOT `end`,
// i.e. it is the half-open range [start, end). A valid interval has start < end.
export interface Interval {
  start: number;
  end: number;
}

export interface Booking extends Interval {
  id: string;
  room: string;
}
