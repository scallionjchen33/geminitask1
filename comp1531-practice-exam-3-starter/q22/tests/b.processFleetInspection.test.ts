import { describe, test, expect } from 'vitest';
import { processFleetInspection } from "../process";
import { VehicleProfile } from "../util";

describe("processFleetInspection()", () => {
  test("processes multiple vehicles and builds inspection report", () => {
    const input: VehicleProfile[] = [
      {
        vehicleId: "VH-11111",
        modelName: "EV Sedan",
        fuelType: "EV",
        odometerReading: 20000,
        lastServiceYear: 2025,
        safetyFeatures: ["Battery Management"]
      },
      {
        vehicleId: "VH-22222",
        modelName: "Gas Truck",
        fuelType: "Petrol",
        odometerReading: -50,
        lastServiceYear: 2024,
        safetyFeatures: ["ABS"]
      }
    ];

    const result = processFleetInspection(input);
    expect(result).toEqual([
      {
        vehicleId: "VH-11111",
        modelName: "EV Sedan",
        passed: true,
        reason: "Vehicle cleared for fleet deployment."
      },
      {
        vehicleId: "VH-22222",
        modelName: "Gas Truck",
        passed: false,
        reason: "Odometer reading '-50' cannot be negative."
      }
    ]);
  });
});
