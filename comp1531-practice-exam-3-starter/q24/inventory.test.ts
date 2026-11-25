import { describe, test, expect, beforeEach } from 'vitest';
import { itemAdd, itemList, itemSearch, itemRemove, clear } from './inventory';

beforeEach(() => { clear(); });

describe('itemAdd', () => {
  test('creates item and returns id', () => {
    const res = itemAdd('SKU-100', 'Wireless Mouse', 'Electronics', 50, 29.99);
    expect(res).toStrictEqual({ itemId: expect.any(Number) });
  });
});
