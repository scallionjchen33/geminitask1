///////////////////////////////////////////////////////////////////////////////
// Interfaces
///////////////////////////////////////////////////////////////////////////////

export interface Match {
  home: string;
  away: string;
  homeGoals: number;
  awayGoals: number;
}

export interface Row {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
}

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Parses a result written like 'Lions 3-1 Tigers' (home team, home goals, '-', away goals, away team).
 * Team names can contain spaces ('Red Stars 2-2 Blue Birds'). Goals are whole numbers.
 * Throws an Error with the EXACT message `Invalid result: '<line>'` if the line is not in that format.
 */
export function parseResult(line: string): Match {
// TODO: complete me!
return { home: '', away: '', homeGoals: 0, awayGoals: 0 };
}

/**
 * Builds the league table from a list of results. A win is worth 3 points, a draw 1, a loss 0.
 * Every team that appears in any result gets a row. Rows are ordered by:
 *   points (highest first), then goal difference (goalsFor - goalsAgainst, highest first),
 *   then goalsFor (highest first), then team name A-Z.
 * An invalid line makes this function throw (see parseResult).
 */
export function table(lines: string[]): Row[] {
// TODO: complete me!
return [];
}

/**
 * The result line (exactly as it was given) with the biggest winning margin. Draws are ignored.
 * The first line wins a tie. Returns undefined if there are no non-draw results.
 * An invalid line makes this function throw (see parseResult).
 */
export function biggestWin(lines: string[]): string | undefined {
// TODO: complete me!
return undefined;
}
