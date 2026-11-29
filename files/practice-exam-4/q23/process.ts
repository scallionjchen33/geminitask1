import { TeamProfile } from './util';
import { validateTeam } from './validate';

///////////////////////////////////////////////////////////////////////////////
// Interfaces
///////////////////////////////////////////////////////////////////////////////

export interface Rejection {
  teamName: string | undefined;
  reason: string;
}

export interface Report {
  accepted: string[];
  rejected: Rejection[];
}

type errorObject = {
  message: string;
}

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Processes a batch of team profiles into a report (see exam paper).
 */
export function processTeams(teams: TeamProfile[]): Report {
  let result: Report = {accepted:[], rejected: []}
  for (const team of teams) {
    try {
      if (result.accepted.includes(team.teamName as string)) {
        throw new Error(`Team name '${team.teamName}' already registered.`)
      }
      const res = validateTeam(team);
      result.accepted.push(team.teamName as string);
    } catch (error) {
      result.rejected.push({teamName: team.teamName, reason: (error as errorObject).message as string})
    }
  }
  return result;
}
