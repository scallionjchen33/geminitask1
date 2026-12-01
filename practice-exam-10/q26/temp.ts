/**
 * Converts a temperature between Celsius ('C'), Fahrenheit ('F') and Kelvin ('K'),
 * rounded to 2 decimal places.
 * Throws an Error (checked in this order):
 *  - 'Value must be a number'          if value is not a number (or is NaN)
 *  - "Unknown unit '<unit>'"           if `from` is not one of C, F, K
 *  - 'Below absolute zero'             if the temperature is colder than -273.15 C
 *  - "Unknown unit '<unit>'"           if `to` is not one of C, F, K
 */
export function convert(value: number, from: string, to: string): number {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new Error('Value must be a number');
  }

  let celsius: number;
  switch (from) {
    case 'C':
      celsius = value;
      break;
    case 'F':
      celsius = (value - 32) * 5 / 9;
      break;
    case 'K':
      celsius = value - 273.15;
      break;
    default:
      throw new Error(`Unknown unit '${from}'`);
  }

  if (celsius < -273.15) {
    throw new Error('Below absolute zero');
  }

  let result: number;
  switch (to) {
    case 'C':
      result = celsius;
      break;
    case 'F':
      result = celsius * 9 / 5 + 32;
      break;
    case 'K':
      result = celsius + 273.15;
      break;
    default:
      throw new Error(`Unknown unit '${to}'`);
  }

  return Math.round(result * 100) / 100;
}
