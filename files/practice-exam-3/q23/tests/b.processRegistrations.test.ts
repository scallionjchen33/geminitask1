import { describe, test, expect } from 'vitest';
import { processRegistrations } from '../process';
import { RunnerProfile } from '../util';

const good = (name: string, runnerId: string): RunnerProfile => ({
  name, runnerId, age: 25, distance: 'Half', medicalClearance: false,
});

describe('processRegistrations()', () => {
  test('empty input', () => {
    expect(processRegistrations([])).toStrictEqual([]);
  });

  test('accepted runner', () => {
    expect(processRegistrations([good('Alice', 'AA111111')])).toStrictEqual([
      { runnerId: 'AA111111', name: 'Alice', accepted: true, reason: 'Registration accepted.' },
    ]);
  });

  test('rejected runner (too young)', () => {
    const young = { ...good('Bob', 'BB222222'), age: 12 };
    expect(processRegistrations([young])).toStrictEqual([
      { runnerId: 'BB222222', name: 'Bob', accepted: false, reason: "Runner age '12' below minimum for event." },
    ]);
  });

  test('mixed results keep input order', () => {
    const input: RunnerProfile[] = [
      good('Alice', 'AA111111'),
      { ...good('Bob', 'BB222222'), distance: 'Marathon' },
      { ...good('Cy', 'bad'), age: 40 },
      good('Dee', 'DD444444'),
      { name: 'Eve', runnerId: 'EE555555' },
    ];
    const result = processRegistrations(input);
    expect(result.map(r => r.accepted)).toStrictEqual([true, false, false, true, false]);
    expect(result.map(r => r.name)).toStrictEqual(['Alice', 'Bob', 'Cy', 'Dee', 'Eve']);
    expect(result[1]?.reason).toBe('Marathon entrants must have medical clearance.');
    expect(result[2]?.reason).toBe("Provided runnerId 'bad' invalid format.");
    expect(result[4]?.reason).toBe("Incomplete registration. Missing fields; 'age', 'distance', 'medicalClearance'.");
  });

  test('does not stop at the first failure', () => {
    const bad = { name: 'X' };
    const result = processRegistrations([bad, good('Y', 'YY000000')]);
    expect(result).toHaveLength(2);
    expect(result[1]?.accepted).toBe(true);
  });
});
