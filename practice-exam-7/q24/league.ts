///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export interface Match {
  home: string;
  away: string;
  homeGoals: number;
  awayGoals: number;
  // Matches that haven't been played yet have played: false (their goals are meaningless)
  played: boolean;
}

export interface TableRow {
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
// Sample Match Data
///////////////////////////////////////////////////////////////////////////////

const matches: Match[] = [
  { home: 'Sharks', away: 'Eels', homeGoals: 2, awayGoals: 1, played: true },
  { home: 'Eels', away: 'Roosters', homeGoals: 0, awayGoals: 0, played: true },
  { home: 'Sharks', away: 'Roosters', homeGoals: 1, awayGoals: 3, played: true },
  { home: 'Roosters', away: 'Tigers', homeGoals: 0, awayGoals: 0, played: false },
];

///////////////////////////////////////////////////////////////////////////////
// Functions to Implement
///////////////////////////////////////////////////////////////////////////////

/**
 * Build the league table from the PLAYED matches only.
 *  - a win is worth 3 points, a draw 1 point each, a loss 0
 *  - a team only appears in the table if it has played at least one match
 *  - rows are sorted by: points (highest first), then goal difference
 *    (goalsFor - goalsAgainst, highest first), then team name A-Z
 *
 * @param {Match[]} matches
 * @returns {TableRow[]}
 */
export function buildTable(matches: Match[]): TableRow[] {
  // TODO: complete me!
  return [];
}

/**
 * The team that has scored the most goals across PLAYED matches.
 * On a tie, the team whose name comes first alphabetically.
 * Returns undefined if no matches have been played.
 *
 * @param {Match[]} matches
 * @returns {string | undefined}
 */
export function topAttack(matches: Match[]): string | undefined {
  // TODO: complete me!
  return undefined;
}
