import { describe, test, expect } from 'vitest';
import { initials, countByLength, cheapestInStock, chunk } from './functions.js';

describe('initials', () => {
  test('simple', () => expect(initials('ada king lovelace')).toStrictEqual('AKL'));
  test('extra spaces', () => expect(initials('  grace   hopper ')).toStrictEqual('GH'));
  test('empty', () => expect(initials('')).toStrictEqual(''));
  test('single', () => expect(initials('Plato')).toStrictEqual('P'));
});

describe('countByLength', () => {
  test('mixed', () => expect(countByLength(['to', 'be', 'or', 'not'])).toStrictEqual({ 2: 3, 3: 1 }));
  test('empty', () => expect(countByLength([])).toStrictEqual({}));
  test('one length', () => expect(countByLength(['aaaa', 'bbbb'])).toStrictEqual({ 4: 2 }));
});

describe('cheapestInStock', () => {
  const items = [
    { name: 'tea', price: 3, stock: 0 },
    { name: 'pie', price: 5, stock: 2 },
    { name: 'bun', price: 4, stock: 1 },
    { name: 'tart', price: 4, stock: 9 },
  ];
  test('skips out of stock, picks cheapest', () => expect(cheapestInStock(items)).toStrictEqual('bun'));
  test('tie -> first', () => expect(cheapestInStock(items.slice(2))).toStrictEqual('bun'));
  test('none in stock', () => expect(cheapestInStock([items[0]])).toStrictEqual(null));
  test('empty', () => expect(cheapestInStock([])).toStrictEqual(null));
});

describe('chunk', () => {
  test('uneven', () => expect(chunk([1, 2, 3, 4, 5], 2)).toStrictEqual([[1, 2], [3, 4], [5]]));
  test('size larger', () => expect(chunk([1, 2], 5)).toStrictEqual([[1, 2]]));
  test('size zero', () => expect(chunk([1, 2], 0)).toStrictEqual([]));
  test('empty array', () => expect(chunk([], 3)).toStrictEqual([]));
  test('exact', () => expect(chunk(['a', 'b', 'c', 'd'], 2)).toStrictEqual([['a', 'b'], ['c', 'd']]));
});
