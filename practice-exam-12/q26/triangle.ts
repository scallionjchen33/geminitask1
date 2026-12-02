/**
 * Classifies a triangle from the lengths of its three sides.
 *   'equilateral'     all three sides equal
 *   'isosceles'       exactly two sides equal
 *   'right scalene'   no sides equal, and a^2 + b^2 = c^2 for the two shorter sides and the longest
 *   'scalene'         anything else that is a valid triangle
 * Throws an Error (checked in this order):
 *  - 'Sides must be positive numbers'   if any side is not a finite number greater than 0
 *  - 'Not a triangle'                   if the two shorter sides don't add up to MORE than the longest
 */
export function classifyTriangle(a: number, b: number, c: number): string {
  for (const side of [a, b, c]) {
    if (typeof side !== 'number' || !Number.isFinite(side) || side <= 0) {
      throw new Error('Sides must be positive numbers');
    }
  }

  const [x, y, z] = [a, b, c].sort((p, q) => p - q) as [number, number, number];
  if (x + y <= z) {
    throw new Error('Not a triangle');
  }

  if (a === b && b === c) {
    return 'equilateral';
  }
  if (a === b || b === c || a === c) {
    return 'isosceles';
  }
  if (x * x + y * y === z * z) {
    return 'right scalene';
  }
  return 'scalene';
}
