import { PatientProfile } from "./util";
import { validatePatient } from "./validate";

export interface TriageResult {
  patientId?: string;
  name?: string;
  admitted: boolean;
  reason: string;
}

export function processTriageQueue(patients: PatientProfile[]): TriageResult[] {
  let result: TriageResult[] = [];
  for (const patient of patients) {
    try {
      let response = validatePatient(patient);
      result.push({
        patientId: patient.patientId,
        name: patient.name,
        admitted: true,
        reason: response
      })
    } catch (error) {
      let errorarr = [...String(error)];
      errorarr.splice(0, 7);
      result.push({
        patientId: patient.patientId,
        name: patient.name,
        admitted: false,
        reason: errorarr.join(''),
      })
    }
  }
  return result;
}
