import { PatientProfile } from "./util";

export interface TriageResult {
  patientId?: string;
  name?: string;
  admitted: boolean;
  reason: string;
}

export function processTriageQueue(patients: PatientProfile[]): TriageResult[] {
  // TODO: complete me
  return [];
}
