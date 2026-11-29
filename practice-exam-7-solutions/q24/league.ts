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
  const rows = new Map<string, TableRow>();

  const getRow = (team: string): TableRow => {
    let row = rows.get(team);
    if (row === undefined) {
      row = { team, played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 };
      rows.set(team, row);
    }
    return row;
  };

  for (const m of matches) {
    if (!m.played) {
      continue;
    }
    const home = getRow(m.home);
    const away = getRow(m.away);

    home.played++;
    away.played++;
    home.goalsFor += m.homeGoals;
    home.goalsAgainst += m.awayGoals;
    away.goalsFor += m.awayGoals;
    away.goalsAgainst += m.homeGoals;

    if (m.homeGoals > m.awayGoals) {
      home.won++;
      home.points += 3;
      away.lost++;
    } else if (m.homeGoals < m.awayGoals) {
      away.won++;
      away.points += 3;
      home.lost++;
    } else {
      home.drawn++;
      away.drawn++;
      home.points++;
      away.points++;
    }
  }

  return [...rows.values()].sort((x, y) =>
    y.points - x.points ||
    (y.goalsFor - y.goalsAgainst) - (x.goalsFor - x.goalsAgainst) ||
    x.team.localeCompare(y.team)
  );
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
  let best: TableRow | undefined;
  for (const row of buildTable(matches)) {
    if (
      best === undefined ||
      row.goalsFor > best.goalsFor ||
      (row.goalsFor === best.goalsFor && row.team < best.team)
    ) {
      best = row;
    }
  }
  return best?.team;
}
