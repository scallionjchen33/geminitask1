export interface VehicleProfile {
  vehicleId?: string;
  modelName?: string;
  fuelType?: 'EV' | 'Petrol' | 'Hybrid';
  odometerReading?: number;
  lastServiceYear?: number;
  safetyFeatures?: string[];
}

export const requiredVehicleFields: (keyof VehicleProfile)[] = [
  "fuelType",
  "lastServiceYear",
  "modelName",
  "odometerReading",
  "safetyFeatures",
  "vehicleId"
];

// Vehicle ID format: "VH-" followed by 5 digits (e.g. VH-12345)
export const vehicleIdRegex = /^VH-\d{5}$/;
