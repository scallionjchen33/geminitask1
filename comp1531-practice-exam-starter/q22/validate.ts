import { PatientProfile, requiredFields, patientIdRegex } from "./util";

/**
 * Validates a patient profile for hospital admission.
 * Throws an Error with an exact message when rules are violated.
 * Returns "Patient cleared for admission." on success.
 */
export function validatePatient(patient: PatientProfile): string {
  const alpha = requiredFields.sort();
  let miss = false;
  let missing = `Incomplete patient profile. Missing fields:` 
  for (const a of alpha) {
    if (!Object.hasOwn(patient, a)) {
      miss = true;
      missing += ` '${a}',`;
    }
  }
  if (miss) {
    let missmessage = [...missing]
    missmessage[missmessage.length - 1] = '.';
    throw new Error(missmessage.join(''));
  }
  if (patient.patientId && !/^P-\d{4}$/.test(patient.patientId)) {
    throw new Error(`Provided patientId '${patient.patientId}' invalid format.`)
  }
  if (patient.age && patient.age < 0) {
    throw new Error(`Patient age '${patient.age}' must be a non-negative number.`)
  }
  if (patient.hasOwnProperty('vitalsRecorded') && patient.vitalsRecorded !== true) {
    throw new Error("Critical priority level requires vitals to be recorded.");
  }
  return "Patient cleared for admission.";
}
