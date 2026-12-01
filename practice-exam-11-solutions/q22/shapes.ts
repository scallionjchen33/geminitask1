import { Shape } from './interface.ts';

const UNIT = 'cm';

/**
 * The area of a shape.
 * @param {{ kind: 'circle', radius: number } | { kind: 'rect', width: number, height: number }} shape - The shape
 * @returns {number} - The area
 */
export function area(shape: Shape): number {
  if (shape.kind === 'circle') {
    return Math.PI * shape.radius ** 2;
  }
  return shape.width * shape.height;
}

/**
 * The perimeter of a shape (the circumference for a circle).
 * @param {{ kind: 'circle', radius: number } | { kind: 'rect', width: number, height: number }} shape - The shape
 * @returns {number} - The perimeter
 */
export function perimeter(shape: Shape): number {
  if (shape.kind === 'circle') {
    return 2 * Math.PI * shape.radius;
  }
  return 2 * (shape.width + shape.height);
}

/**
 * A new shape of the same kind with every length multiplied by `factor`. The original is not changed.
 * @param {{ kind: 'circle', radius: number } | { kind: 'rect', width: number, height: number }} shape - The shape
 * @param {number} factor - What to multiply the lengths by
 * @returns {{ kind: 'circle', radius: number } | { kind: 'rect', width: number, height: number }} - The scaled shape
 */
export function scale(shape: Shape, factor: number): Shape {
  if (shape.kind === 'circle') {
    return { kind: 'circle', radius: shape.radius * factor };
  }
  return { kind: 'rect', width: shape.width * factor, height: shape.height * factor };
}

/**
 * Describe a shape as text: "circle r=2cm" or "rect 3x4cm".
 * @param {{ kind: 'circle', radius: number } | { kind: 'rect', width: number, height: number }} shape - The shape
 * @returns {string} - The description
 */
export function describe(shape: Shape): string {
  const text = shape.kind === 'circle' ? `circle r=${shape.radius}${UNIT}` : `rect ${shape.width}x${shape.height}${UNIT}`;
  return text;
}

/**
 * Find the shape with the largest area. The first one wins a tie.
 * @param {Shape[]} shapes - The shapes to look through
 * @returns {Shape | undefined} - The largest shape, or undefined if there are none
 */
export function largest(shapes: Shape[]): Shape | undefined {
  let best: Shape | undefined = undefined;
  for (const s of shapes) {
    if (!best || area(s) > area(best)) {
      best = s;
    }
  }
  return best;
}
