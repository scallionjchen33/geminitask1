///////////////////////////////////////////////////////////////////////////////
// Consts and Types
///////////////////////////////////////////////////////////////////////////////

const Screens = ['A', 'B', 'C'] as const;
type Screen = typeof Screens[number];

export interface Session {
  sessionId: number;
  movie: string;
  screen: Screen;
  // 24-hour HH:MM e.g. '18:30'
  time: string;
  seatsAvailable: number;
  price: number;
}

export interface ErrorObject {
  error: string;
  message: string;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data
///////////////////////////////////////////////////////////////////////////////

const sessions: Session[] = [];
let nextSessionId = 1;

// Valid 24-hour time: 00:00 to 23:59
const timeRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

const isScreen = (s: string): s is Screen => (Screens as readonly string[]).includes(s);

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

export function sessionAdd(
  movie: string, screen: string, time: string, seatsAvailable: number, price: number
): { sessionId: number } | ErrorObject {
  if (!movie || movie.length > 50) {
    return { error: 'INVALID_MOVIE', message: 'Movie must be 1-50 characters' };
  }
  if (!isScreen(screen)) {
    return { error: 'INVALID_SCREEN', message: `Screen '${screen}' must be one of ${Screens}` };
  }
  if (!timeRegex.test(time)) {
    return { error: 'INVALID_TIME', message: `Time '${time}' is not a valid HH:MM` };
  }
  if (!Number.isInteger(seatsAvailable) || seatsAvailable < 1 || seatsAvailable > 200) {
    return { error: 'INVALID_SEATS', message: 'Seats must be an integer between 1 and 200' };
  }
  if (price < 5 || price > 50) {
    return { error: 'INVALID_PRICE', message: 'Price must be between 5 and 50' };
  }
  if (sessions.find(s => s.movie === movie && s.screen === screen && s.time === time)) {
    return { error: 'INVALID_SESSION', message: 'That session already exists' };
  }

  const sessionId = nextSessionId++;
  sessions.push({ sessionId, movie, screen, time, seatsAvailable, price });
  return { sessionId };
}

export function sessionList(): { sessions: Session[] } {
  return { sessions: sessions.map(s => ({ ...s })) };
}

/**
 * Search sessions. All provided filters must match.
 * *! Hint: movie, screen and maxPrice can each be undefined.
 */
export function sessionSearch(
  movie?: string, screen?: string, maxPrice?: number
): { sessions: Session[] } | ErrorObject {
  if (Number.isNaN(maxPrice)) {
    return { error:'INVALID_PRICE', message: 'invalid price' };
  }
  let result: Session[] = [...sessions]
  if (movie) {
    result = result.filter(session => session.movie.toLowerCase().includes(movie.toLowerCase()));
  }
  if (screen) {
    if (screen != "A" && screen != "B" && screen != "C") {
      return { error:'INVALID_SCREEN', message: 'invalid screen' };
    }
    result = result.filter(session => session.screen === screen);
  }
  if (maxPrice) {
    if ((maxPrice < 0 || typeof maxPrice !== "number" || Number.isNaN(maxPrice))) {
      return { error:'INVALID_PRICE', message: 'invalid price' };
    }
    result = result.filter(session => session.price <= maxPrice);
  }
  return {sessions: result};
}

/**
 * Book tickets for a session. Reduces seatsAvailable and returns the total cost.
 */
export function sessionBook(
  sessionId: number, tickets: number
): { total: number } | ErrorObject {
  if (!Number.isInteger(tickets) || tickets <= 0) {
    return { error: "INVALID_TICKETS", message: "invalid tickets"}
  }
  let session = sessions.find(session => session.sessionId = sessionId)
  if (!session || sessionId > sessions.length) {
    return { error: "INVALID_SESSION_ID", message: "invalid session id"}
  }
  if (session?.seatsAvailable >= tickets) {
    session.seatsAvailable -= tickets;
  } else {
    return { error: 'NOT_ENOUGH_SEATS', message: "not enough seats"}
  }
  return {total: session.price * tickets};
}

/**
 * Remove a session. Only a 'manager' may do this.
 * @param role - value of the `role` header (may be undefined if not sent)
 */
export function sessionRemove(
  role: string | undefined, sessionId: number
): Record<string, never> | ErrorObject {
  if (!role || role !== 'manager') {
    return { error: "INVALID_ROLE", message: "invalid role"};
  }
  let session = sessions.find(session => session.sessionId = sessionId)
  if (!session || sessionId > sessions.length) {
    return { error: "INVALID_SESSION_ID", message: "invalid session id"}
  }
  sessions.splice(sessions.indexOf(session), 1);
  return {};
}

export function clear() {
  sessions.length = 0;
  nextSessionId = 1;
  return {};
}
