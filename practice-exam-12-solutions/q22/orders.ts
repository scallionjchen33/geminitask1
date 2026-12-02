import { Order, Status } from './interface.ts';

/**
 * The total cost of an order: quantity x price for every item, added up.
 * @param {Order} order - The order
 * @returns {number} - The total cost
 */
export function orderTotal(order: Order): number {
  let total = 0;
  for (const item of order.items) {
    total += item.qty * item.price;
  }
  return total;
}

/**
 * Get the orders that have a given status. An order's status is always
 * one of 'pending', 'shipped' or 'delivered'.
 * @param {Order[]} orders - The orders
 * @param {'pending' | 'shipped' | 'delivered'} status - The status to keep
 * @returns {Order[]} - The matching orders, in order
 */
export function byStatus(orders: Order[], status: Status): Order[] {
  return orders.filter(o => o.status === status);
}

/**
 * The names of the customers who have orders. Each name appears once, in the
 * order it first appears in `orders`.
 * @param {Order[]} orders - The orders
 * @returns {string[]} - The distinct customer names
 */
export function customerNames(orders: Order[]): string[] {
  const seen: string[] = [];
  for (const o of orders) {
    if (!seen.includes(o.customer)) {
      seen.push(o.customer);
    }
  }
  return seen;
}

/**
 * Find an order by its id.
 * @param {Order[]} orders - The orders
 * @param {number} id - The id to look for
 * @returns {Order | undefined} - The order, or undefined if there is none
 */
export function findOrder(orders: Order[], id: number): Order | undefined {
  return orders.find(o => o.id === id);
}

/**
 * Change the status of one order. Returns a new array and does not change the original.
 * If no order has that id, the returned array is just a copy of the original.
 * @param {Order[]} orders - The orders
 * @param {number} id - The id of the order to change
 * @param {'pending' | 'shipped' | 'delivered'} status - The new status
 * @returns {Order[]} - The updated orders
 */
export function updateStatus(orders: Order[], id: number, status: Status): Order[] {
  return orders.map(o => o.id === id ? { ...o, status } : o);
}
