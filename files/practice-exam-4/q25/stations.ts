///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export interface Station {
  stationId: number;
  name: string;
  suburb: string;
  capacity: number;
  bikesAvailable: number;
}

export interface ErrorObject {
  error: string;
  message: string;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data
///////////////////////////////////////////////////////////////////////////////

const stations: Station[] = [];
let nextStationId = 1;

const err = (error: string, message: string): ErrorObject => ({ error, message });

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

export function stationAdd(
  name: string, suburb: string, capacity: number, bikesAvailable: number
): { stationId: number } | ErrorObject {
  if (!name || name.length > 30) {
    return err('INVALID_NAME', 'Name must be 1-30 characters');
  }
  if (!suburb) {
    return err('INVALID_SUBURB', 'Suburb must not be empty');
  }
  if (!Number.isInteger(capacity) || capacity < 5 || capacity > 50) {
    return err('INVALID_CAPACITY', 'Capacity must be an integer between 5 and 50');
  }
  if (!Number.isInteger(bikesAvailable) || bikesAvailable < 0 || bikesAvailable > capacity) {
    return err('INVALID_BIKES', 'Bikes must be an integer between 0 and capacity');
  }
  if (stations.find(s => s.name === name)) {
    return err('INVALID_STATION', `A station named '${name}' already exists`);
  }

  const stationId = nextStationId++;
  stations.push({ stationId, name, suburb, capacity, bikesAvailable });
  return { stationId };
}

export function stationList(): { stations: Station[] } {
  return { stations: stations.map(s => ({ ...s })) };
}

/**
 * Search stations. All provided filters must match.
 * *! Hint: suburb, minBikes and hasSpace can each be undefined.
 * hasSpace arrives as the STRING 'true' or 'false' (it comes from a query string).
 */
export function stationSearch(
  suburb?: string, minBikes?: number, hasSpace?: string
): { stations: Station[] } | ErrorObject {
  // TODO: complete me!
  return { stations: [] };
}

/**
 * Change the number of bikes at a station.
 * change < 0 means bikes were rented out, change > 0 means bikes were returned.
 * Returns the new number of bikes available.
 */
export function stationChangeBikes(
  stationId: number, change: number
): { bikesAvailable: number } | ErrorObject {
  // TODO: complete me!
  return { bikesAvailable: -1 };
}

/**
 * Remove a station. Only an 'admin' may do this.
 * @param role - value of the `role` header (may be undefined if not sent)
 */
export function stationRemove(
  role: string | undefined, stationId: number
): Record<string, never> | ErrorObject {
  // TODO: complete me!
  return {};
}

export function clear() {
  stations.length = 0;
  nextStationId = 1;
  return {};
}
