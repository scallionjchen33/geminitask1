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
  const match = /^(.+) (\d+)-(\d+) (.+)$/.exec(line);
  if (match === null) {
    throw new Error(`Invalid result: '${line}'`);
  }
  return {
    home: match[1]!,
    away: match[4]!,
    homeGoals: Number(match[2]),
    awayGoals: Number(match[3]),
  };
}

/**
 * Builds the league table from a list of results. A win is worth 3 points, a draw 1, a loss 0.
 * Every team that appears in any result gets a row. Rows are ordered by:
 *   points (highest first), then goal difference (goalsFor - goalsAgainst, highest first),
 *   then goalsFor (highest first), then team name A-Z.
 * An invalid line makes this function throw (see parseResult).
 */
export function table(lines: string[]): Row[] {
  const rows = new Map<string, Row>();
  const rowFor = (team: string): Row => {
    if (!rows.has(team)) {
      rows.set(team, { team, played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 });
    }
    return rows.get(team)!;
  };

  for (const line of lines) {
    const m = parseResult(line);
    const home = rowFor(m.home);
    const away = rowFor(m.away);

    home.played += 1;
    away.played += 1;
    home.goalsFor += m.homeGoals;
    home.goalsAgainst += m.awayGoals;
    away.goalsFor += m.awayGoals;
    away.goalsAgainst += m.homeGoals;

    if (m.homeGoals > m.awayGoals) {
      home.won += 1;
      home.points += 3;
      away.lost += 1;
    } else if (m.homeGoals < m.awayGoals) {
      away.won += 1;
      away.points += 3;
      home.lost += 1;
    } else {
      home.drawn += 1;
      away.drawn += 1;
      home.points += 1;
      away.points += 1;
    }
  }

  return [...rows.values()].sort((a, b) =>
    b.points - a.points ||
    (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst) ||
    b.goalsFor - a.goalsFor ||
    a.team.localeCompare(b.team)
  );
}

/**
 * The result line (exactly as it was given) with the biggest winning margin. Draws are ignored.
 * The first line wins a tie. Returns undefined if there are no non-draw results.
 * An invalid line makes this function throw (see parseResult).
 */
export function biggestWin(lines: string[]): string | undefined {
  let best: string | undefined;
  let bestMargin = 0;
  for (const line of lines) {
    const m = parseResult(line);
    const margin = Math.abs(m.homeGoals - m.awayGoals);
    if (margin > bestMargin) {
      best = line;
      bestMargin = margin;
    }
  }
  return best;
}
