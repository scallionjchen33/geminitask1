import { describe, test, expect } from 'vitest';
import { TeamProfile } from '../util';
import { validateTeam } from '../validate';

describe('validateTeam', () => {
  const base: TeamProfile = {
    teamName: 'Byte Me',
    contactEmail: 'lead@uni.edu.au',
    members: ['Ana', 'Ben', 'Cy'],
    track: 'Web',
    hasMentor: false,
  };

  test('success - meets all requirements', () => {
    expect(validateTeam(base)).toBe('Team accepted.');
  });

  test('success - AI track with a mentor', () => {
    expect(validateTeam({ ...base, track: 'AI', hasMentor: true })).toBe('Team accepted.');
  });

  test('success - boundary sizes 2 and 4 members, name lengths 3 and 20', () => {
    expect(validateTeam({ ...base, members: ['a', 'b'], teamName: 'abc' })).toBe('Team accepted.');
    expect(validateTeam({ ...base, members: ['a', 'b', 'c', 'd'], teamName: 'x'.repeat(20) })).toBe('Team accepted.');
  });

  test.each(['ab', 'x'.repeat(21), ''])('error - team name "%s" wrong length', (teamName) => {
    expect(() => validateTeam({ ...base, teamName }))
      .toThrow(`Team name '${teamName}' must be 3-20 characters.`);
  });

  test.each(['nope', 'a@b', '@b.com', 'a b@c.com', ''])('error - bad email "%s"', (contactEmail) => {
    expect(() => validateTeam({ ...base, contactEmail })).toThrow(`Invalid contact email '${contactEmail}'.`);
  });

  test.each([[[]], [['solo']], [['a', 'b', 'c', 'd', 'e']]])('error - %j members', (members) => {
    expect(() => validateTeam({ ...base, members }))
      .toThrow(`Team has '${members.length}' members; must be 2-4.`);
  });

  test('error - AI track without a mentor', () => {
    expect(() => validateTeam({ ...base, track: 'AI', hasMentor: false }))
      .toThrow('AI track teams must include a mentor.');
  });

  test('error - one field missing', () => {
    const { track, ...rest } = base;
    expect(() => validateTeam(rest)).toThrow("Incomplete team profile. Missing fields; 'track'.");
  });

  test('error - multiple missing fields are alphabetised', () => {
    expect(() => validateTeam({}))
      .toThrow("Incomplete team profile. Missing fields; 'contactEmail', 'hasMentor', 'members', 'teamName', 'track'.");
  });

  test('error order - missing fields beat everything else', () => {
    expect(() => validateTeam({ teamName: 'x', members: [] }))
      .toThrow("Incomplete team profile. Missing fields; 'contactEmail', 'hasMentor', 'track'.");
  });

  test('error order - name, then email, then size, then mentor', () => {
    const bad: TeamProfile = { teamName: 'x', contactEmail: 'bad', members: [], track: 'AI', hasMentor: false };
    expect(() => validateTeam(bad)).toThrow("Team name 'x' must be 3-20 characters.");
    expect(() => validateTeam({ ...bad, teamName: 'xyz' })).toThrow("Invalid contact email 'bad'.");
    expect(() => validateTeam({ ...bad, teamName: 'xyz', contactEmail: 'a@b.co' })).toThrow("Team has '0' members; must be 2-4.");
    expect(() => validateTeam({ ...bad, teamName: 'xyz', contactEmail: 'a@b.co', members: ['a', 'b'] }))
      .toThrow('AI track teams must include a mentor.');
  });
});
