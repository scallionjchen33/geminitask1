export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface PatientProfile {
  name?: string;
  patientId?: string;
  age?: number;
  priorityLevel?: PriorityLevel;
  vitalsRecorded?: boolean;
  notes?: string[];
}

export const requiredFields: (keyof PatientProfile)[] = [
  "name", "patientId", "age", "priorityLevel", "vitalsRecorded", "notes"
];

export const patientIdRegex = /^P-\d{4}$/;
