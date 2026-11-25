import { describe, test, expect } from 'vitest';
import { VehicleProfile } from '../util';
import { validateVehicle } from '../validate';

describe('validateVehicle', () => {
  const baseVehicle: VehicleProfile = {
    vehicleId: "VH-98765",
    modelName: "Fleet Cruiser 3000",
    fuelType: "EV",
    odometerReading: 45000,
    lastServiceYear: 2025,
    safetyFeatures: ["ABS", "Battery Management", "Lane Assist"],
  };

  test('success - vehicle cleared for deployment', () => {
    expect(validateVehicle(baseVehicle)).toBe("Vehicle cleared for fleet deployment.");
  });

  test('error - negative odometer reading', () => {
    const v = { ...baseVehicle, odometerReading: -100 };
    expect(() => validateVehicle(v)).toThrow("Odometer reading '-100' cannot be negative.");
  });

  test('error - invalid vehicleId format', () => {
    const v = { ...baseVehicle, vehicleId: "INVALID_ID" };
    expect(() => validateVehicle(v)).toThrow("Provided vehicleId 'INVALID_ID' invalid format.");
  });

  test('error - EV missing Battery Management feature', () => {
    const v = { ...baseVehicle, safetyFeatures: ["ABS", "Lane Assist"] };
    expect(() => validateVehicle(v)).toThrow("Electric Vehicle must have 'Battery Management' feature.");
  });

  test('error - missing required fields (alphabetized)', () => {
    const incomplete: VehicleProfile = {} as any;
    const expected = "Incomplete vehicle profile. Missing fields; 'fuelType', 'lastServiceYear', 'modelName', 'odometerReading', 'safetyFeatures', 'vehicleId'.";
    expect(() => validateVehicle(incomplete)).toThrow(expected);
  });
});
