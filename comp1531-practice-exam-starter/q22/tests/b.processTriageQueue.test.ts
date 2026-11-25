import { describe, test, expect } from 'vitest';
import { processTriageQueue } from "../process";
import { PatientProfile } from "../util";

describe("processTriageQueue()", () => {
  test("processes valid and invalid patients correctly preserving order", () => {
    const input: PatientProfile[] = [
      {
        name: "Alice Smith",
        patientId: "P-2001",
        age: 28,
        priorityLevel: "Low",
        vitalsRecorded: true,
        notes: []
      },
      {
        name: "Bob Jones",
        patientId: "INVALID",
        age: 45,
        priorityLevel: "High",
        vitalsRecorded: true,
        notes: ["Observation"]
      }
    ];

    const result = processTriageQueue(input);
    expect(result).toEqual([
      {
        patientId: "P-2001",
        name: "Alice Smith",
        admitted: true,
        reason: "Patient cleared for admission."
      },
      {
        patientId: "INVALID",
        name: "Bob Jones",
        admitted: false,
        reason: "Provided patientId 'INVALID' invalid format."
      }
    ]);
  });
});
