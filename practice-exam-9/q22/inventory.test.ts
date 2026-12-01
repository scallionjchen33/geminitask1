import { describe, test, expect } from 'vitest';
import { findBySku, restock, totalValue, lowStock, skuQuantities } from './inventory.ts';

const pen = { sku: 'PEN', qty: 10, price: 2 };
const ink = { sku: 'INK', qty: 3 };

describe('findBySku()', () => {
  test('found', () => {
    expect(findBySku([pen, ink], 'INK')).toStrictEqual(ink);
  });
  test('not found', () => {
    expect(findBySku([pen], 'NOPE')).toBeUndefined();
  });
});

describe('restock()', () => {
  test('adds to an existing item', () => {
    expect(restock([pen, ink], 'INK', 7)).toStrictEqual([pen, { sku: 'INK', qty: 10 }]);
  });
  test('adds a new item', () => {
    expect(restock([pen], 'CAP', 4)).toStrictEqual([pen, { sku: 'CAP', qty: 4 }]);
  });
  test('does not change the original', () => {
    const items = [{ sku: 'A', qty: 1 }];
    restock(items, 'A', 5);
    expect(items[0].qty).toBe(1);
  });
});

describe('totalValue()', () => {
  test('items without a price count as 0', () => {
    expect(totalValue([pen, ink])).toBe(20);
  });
  test('empty', () => {
    expect(totalValue([])).toBe(0);
  });
});

describe('lowStock()', () => {
  test('default threshold is 5', () => {
    expect(lowStock([pen, ink])).toStrictEqual(['INK']);
  });
  test('custom threshold', () => {
    expect(lowStock([pen, ink], 11)).toStrictEqual(['PEN', 'INK']);
    expect(lowStock([pen, ink], 3)).toStrictEqual([]);
  });
});

describe('skuQuantities()', () => {
  test('maps sku to qty', () => {
    expect(skuQuantities([pen, ink])).toStrictEqual({ PEN: 10, INK: 3 });
  });
  test('empty', () => {
    expect(skuQuantities([])).toStrictEqual({});
  });
});
