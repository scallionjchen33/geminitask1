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

export function sessionSearch(
  movie?: string, screen?: string, maxPrice?: number
): { sessions: Session[] } | ErrorObject {
  if (screen !== undefined && !isScreen(screen)) {
    return { error: 'INVALID_SCREEN', message: `Screen '${screen}' must be one of ${Screens}` };
  }
  if (maxPrice !== undefined && (Number.isNaN(maxPrice) || maxPrice < 0)) {
    return { error: 'INVALID_PRICE', message: 'maxPrice must be a non-negative number' };
  }

  const result = sessions.filter(s =>
    (movie === undefined || s.movie.toLowerCase().includes(movie.toLowerCase())) &&
    (screen === undefined || s.screen === screen) &&
    (maxPrice === undefined || s.price <= maxPrice)
  );
  return { sessions: result.map(s => ({ ...s })) };
}

export function sessionBook(
  sessionId: number, tickets: number
): { total: number } | ErrorObject {
  const session = sessions.find(s => s.sessionId === sessionId);
  if (!session) {
    return { error: 'INVALID_SESSION_ID', message: `Session ${sessionId} does not exist` };
  }
  if (!Number.isInteger(tickets) || tickets < 1) {
    return { error: 'INVALID_TICKETS', message: 'Tickets must be an integer >= 1' };
  }
  if (tickets > session.seatsAvailable) {
    return { error: 'NOT_ENOUGH_SEATS', message: `Only ${session.seatsAvailable} seats left` };
  }
  session.seatsAvailable -= tickets;
  return { total: tickets * session.price };
}

export function sessionRemove(
  role: string | undefined, sessionId: number
): Record<string, never> | ErrorObject {
  if (role !== 'manager') {
    return { error: 'INVALID_ROLE', message: "Only a 'manager' can remove sessions" };
  }
  const index = sessions.findIndex(s => s.sessionId === sessionId);
  if (index === -1) {
    return { error: 'INVALID_SESSION_ID', message: `Session ${sessionId} does not exist` };
  }
  sessions.splice(index, 1);
  return {};
}

export function clear() {
  sessions.length = 0;
  nextSessionId = 1;
  return {};
}
