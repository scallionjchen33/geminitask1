import { describe, test, expect } from 'vitest';
import { processTeams } from '../process';
import { TeamProfile } from '../util';

const team = (teamName: string, extra: Partial<TeamProfile> = {}): TeamProfile => ({
  teamName,
  contactEmail: 'lead@uni.edu.au',
  members: ['Ana', 'Ben'],
  track: 'Mobile',
  hasMentor: false,
  ...extra,
});

describe('processTeams()', () => {
  test('empty batch', () => {
    expect(processTeams([])).toStrictEqual({ accepted: [], rejected: [] });
  });

  test('all accepted, in input order', () => {
    expect(processTeams([team('Zeta'), team('Alpha')])).toStrictEqual({
      accepted: ['Zeta', 'Alpha'],
      rejected: [],
    });
  });

  test('rejected team includes the reason', () => {
    expect(processTeams([team('Solo', { members: ['x'] })])).toStrictEqual({
      accepted: [],
      rejected: [{ teamName: 'Solo', reason: "Team has '1' members; must be 2-4." }],
    });
  });

  test('duplicate team names in the same batch are rejected (first one wins)', () => {
    expect(processTeams([team('Dupes'), team('Other'), team('Dupes')])).toStrictEqual({
      accepted: ['Dupes', 'Other'],
      rejected: [{ teamName: 'Dupes', reason: "Team name 'Dupes' already registered." }],
    });
  });

  test('an invalid team does not reserve its name', () => {
    const result = processTeams([team('Retry', { contactEmail: 'bad' }), team('Retry')]);
    expect(result.accepted).toStrictEqual(['Retry']);
    expect(result.rejected).toStrictEqual([{ teamName: 'Retry', reason: "Invalid contact email 'bad'." }]);
  });

  test('incomplete profile is rejected with undefined name and processing continues', () => {
    const result = processTeams([{ members: ['a', 'b'] }, team('After')]);
    expect(result.accepted).toStrictEqual(['After']);
    expect(result.rejected).toHaveLength(1);
    expect(result.rejected[0]?.teamName).toBeUndefined();
    expect(result.rejected[0]?.reason)
      .toBe("Incomplete team profile. Missing fields; 'contactEmail', 'hasMentor', 'teamName', 'track'.");
  });

  test('rejections keep input order', () => {
    const result = processTeams([
      team('Aa1', { members: [] }),
      team('Good'),
      team('Bb2', { track: 'AI' }),
    ]);
    expect(result.rejected.map(r => r.teamName)).toStrictEqual(['Aa1', 'Bb2']);
    expect(result.accepted).toStrictEqual(['Good']);
  });
});
