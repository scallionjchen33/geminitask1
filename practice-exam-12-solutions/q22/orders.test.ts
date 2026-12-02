import { describe, test, expect } from 'vitest';
import { orderTotal, byStatus, customerNames, findOrder, updateStatus } from './orders.ts';

const o1 = { id: 1, customer: 'Amy', items: [{ name: 'pen', qty: 3, price: 2 }, { name: 'ink', qty: 1, price: 5 }], status: 'pending' as const };
const o2 = { id: 2, customer: 'Bob', items: [], status: 'shipped' as const, note: 'fragile' };
const o3 = { id: 3, customer: 'Amy', items: [{ name: 'cap', qty: 2, price: 4 }], status: 'pending' as const };

describe('orderTotal()', () => {
  test('adds qty x price', () => {
    expect(orderTotal(o1)).toBe(11);
  });
  test('no items', () => {
    expect(orderTotal(o2)).toBe(0);
  });
});

describe('byStatus()', () => {
  test('filters', () => {
    expect(byStatus([o1, o2, o3], 'pending')).toStrictEqual([o1, o3]);
    expect(byStatus([o1, o2, o3], 'delivered')).toStrictEqual([]);
  });
});

describe('customerNames()', () => {
  test('distinct names in first-appearance order', () => {
    expect(customerNames([o1, o2, o3])).toStrictEqual(['Amy', 'Bob']);
    expect(customerNames([])).toStrictEqual([]);
  });
});

describe('findOrder()', () => {
  test('found / not found', () => {
    expect(findOrder([o1, o2], 2)).toStrictEqual(o2);
    expect(findOrder([o1, o2], 9)).toBeUndefined();
  });
});

describe('updateStatus()', () => {
  test('changes one order and leaves the original alone', () => {
    const orders = [o1, o2];
    const updated = updateStatus(orders, 1, 'delivered');
    expect(updated[0]).toStrictEqual({ ...o1, status: 'delivered' });
    expect(updated[1]).toStrictEqual(o2);
    expect(orders[0]!.status).toBe('pending');
  });
  test('unknown id gives an unchanged copy', () => {
    const orders = [o1];
    const updated = updateStatus(orders, 99, 'shipped');
    expect(updated).toStrictEqual(orders);
    expect(updated).not.toBe(orders);
  });
});
