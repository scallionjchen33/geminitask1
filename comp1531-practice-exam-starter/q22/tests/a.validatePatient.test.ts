import { describe, test, expect } from 'vitest';
import { PatientProfile } from '../util';
import { validatePatient } from '../validate';

describe('validatePatient', () => {
  const basePatient: PatientProfile = {
    name: "John Doe",
    patientId: "P-1042",
    age: 35,
    priorityLevel: "Medium",
    vitalsRecorded: true,
    notes: ["Stable"],
  };

  test('success - valid patient', () => {
    expect(validatePatient(basePatient)).toBe("Patient cleared for admission.");
  });

  test('error - invalid patientId format', () => {
    const invalid = { ...basePatient, patientId: "1042" };
    expect(() => validatePatient(invalid)).toThrow("Provided patientId '1042' invalid format.");
  });

  test('error - age negative', () => {
    const invalid = { ...basePatient, age: -5 };
    expect(() => validatePatient(invalid)).toThrow("Patient age '-5' must be a non-negative number.");
  });

  test('error - critical missing vitals', () => {
    const invalid: PatientProfile = { ...basePatient, priorityLevel: "Critical", vitalsRecorded: false };
    expect(() => validatePatient(invalid)).toThrow("Critical priority level requires vitals to be recorded.");
  });

  test('error - missing required fields (alphabetical)', () => {
    const incomplete: PatientProfile = {} as any;
    expect(() => validatePatient(incomplete)).toThrow(
      "Incomplete patient profile. Missing fields: 'age', 'name', 'notes', 'patientId', 'priorityLevel', 'vitalsRecorded'."
    );
  });
});
