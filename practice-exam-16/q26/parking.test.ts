import { describe, test, expect } from 'vitest';
import { parkingFee } from './parking.ts';

// Q26 Part A: add tests (one call to parkingFee per test) until
//   npm run test-parking
// reports 100% statement, branch, function and line coverage for parking.ts.

describe('parkingFee', () => {
  test('first 15 minutes are free', () => {
    expect(parkingFee(15, 'car', false)).toStrictEqual(0);
  });

  // TODO: complete me!
});
