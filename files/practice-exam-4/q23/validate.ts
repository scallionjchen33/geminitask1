import { TeamProfile, requiredFields, emailRegex } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Validates a hackathon team profile.
 * Returns 'Team accepted.' or throws an Error (see exam paper).
 */
export function validateTeam(team: TeamProfile): string {
  const missing = requiredFields.filter(f => team[f] === undefined).sort();
  if (missing.length > 0) {
    const list = missing.map(f => `'${f}'`).join(', ');
    throw new Error(`Incomplete team profile. Missing fields; ${list}.`);
  }
  const name = team.teamName as string
  if (name.length < 3 || name.length > 20) {
    throw new Error(`Team name '${name}' must be 3-20 characters.`)
  }
  if (!emailRegex.test(team.contactEmail as string)) {
    throw new Error(`Invalid contact email '${team.contactEmail}'.`) 
  }
  const size = (team.members as string[]).length;
  if (size < 2 || size > 4) {
    throw new Error(`Team has '${size}' members; must be 2-4.`)
  }
  const track = team.track as string;
  if (track === 'AI' && !team.hasMentor) {
    throw new Error("AI track teams must include a mentor.")
  }
  return "Team accepted."
}
