import { describe, test, expect } from 'vitest';
import { area, perimeter, scale, describe as describeShape, largest } from './shapes.ts';

const circle = { kind: 'circle' as const, radius: 2 };
const rect = { kind: 'rect' as const, width: 3, height: 4 };
const square = { kind: 'rect' as const, width: 2, height: 6 };

describe('area()', () => {
  test('circle', () => {
    expect(area(circle)).toBeCloseTo(12.566, 3);
  });
  test('rect', () => {
    expect(area(rect)).toBe(12);
  });
});

describe('perimeter()', () => {
  test('circle', () => {
    expect(perimeter(circle)).toBeCloseTo(12.566, 3);
  });
  test('rect', () => {
    expect(perimeter(rect)).toBe(14);
  });
});

describe('scale()', () => {
  test('circle', () => {
    expect(scale(circle, 3)).toStrictEqual({ kind: 'circle', radius: 6 });
  });
  test('rect', () => {
    expect(scale(rect, 2)).toStrictEqual({ kind: 'rect', width: 6, height: 8 });
  });
  test('does not change the original', () => {
    scale(rect, 10);
    expect(rect.width).toBe(3);
  });
});

describe('describe()', () => {
  test('circle', () => {
    expect(describeShape(circle)).toBe('circle r=2cm');
  });
  test('rect', () => {
    expect(describeShape(rect)).toBe('rect 3x4cm');
  });
});

describe('largest()', () => {
  test('finds the largest area', () => {
    expect(largest([rect, circle])).toStrictEqual(circle);
  });
  test('first wins a tie', () => {
    expect(largest([rect, square])).toStrictEqual(rect);
  });
  test('empty', () => {
    expect(largest([])).toBeUndefined();
  });
});
