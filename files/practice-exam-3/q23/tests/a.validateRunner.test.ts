import { describe, test, expect } from 'vitest';
import { RunnerProfile } from '../util';
import { validateRunner } from '../validate';

describe('validateRunner', () => {
  const base: RunnerProfile = {
    name: 'Sam Chen',
    runnerId: 'AB123456',
    age: 30,
    distance: 'Marathon',
    medicalClearance: true,
  };

  test('success - meets all requirements', () => {
    expect(validateRunner(base)).toBe('Registration accepted.');
  });

  test('success - medicalClearance false is fine for a 10K', () => {
    expect(validateRunner({ ...base, distance: '10K', medicalClearance: false }))
      .toBe('Registration accepted.');
  });

  test('success - age 16 is allowed', () => {
    expect(validateRunner({ ...base, distance: 'Half', age: 16 })).toBe('Registration accepted.');
  });

  test.each(['ab123456', 'AB12345', 'ABC12345', 'AB1234567', '12345678', ''])(
    'error - invalid runnerId "%s"', (runnerId) => {
      expect(() => validateRunner({ ...base, runnerId }))
        .toThrow(`Provided runnerId '${runnerId}' invalid format.`);
    });

  test('error - too young', () => {
    expect(() => validateRunner({ ...base, age: 15 }))
      .toThrow("Runner age '15' below minimum for event.");
  });

  test('error - marathon without medical clearance', () => {
    expect(() => validateRunner({ ...base, medicalClearance: false }))
      .toThrow('Marathon entrants must have medical clearance.');
  });

  test('error - one field missing', () => {
    const { age, ...rest } = base;
    expect(() => validateRunner(rest)).toThrow("Incomplete registration. Missing fields; 'age'.");
  });

  test('error - multiple missing fields are alphabetised', () => {
    expect(() => validateRunner({}))
      .toThrow("Incomplete registration. Missing fields; 'age', 'distance', 'medicalClearance', 'name', 'runnerId'.");
  });

  test('error - missing fields take priority over every other error', () => {
    expect(() => validateRunner({ runnerId: 'bad', age: 3 }))
      .toThrow("Incomplete registration. Missing fields; 'distance', 'medicalClearance', 'name'.");
  });

  test('error order - runnerId is checked before age', () => {
    expect(() => validateRunner({ ...base, runnerId: 'bad', age: 3 }))
      .toThrow("Provided runnerId 'bad' invalid format.");
  });

  test('error order - age is checked before medical clearance', () => {
    expect(() => validateRunner({ ...base, age: 3, medicalClearance: false }))
      .toThrow("Runner age '3' below minimum for event.");
  });
});
