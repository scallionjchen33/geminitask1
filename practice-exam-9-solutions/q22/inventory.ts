import { Item } from './interface.ts';

const LOW_STOCK_DEFAULT = 5;

/**
 * Find an item by its SKU.
 * @param {Item[]} items - The items to search
 * @param {string} sku - The SKU to look for
 * @returns {Item | undefined} - The matching item, or undefined if there is none
 */
export function findBySku(items: Item[], sku: string): Item | undefined {
  return items.find(i => i.sku === sku);
}

/**
 * Add `amount` to the quantity of the item with this SKU. If no item has that SKU, a new item
 * is added with qty equal to `amount` (and no price). The original array is not changed.
 * @param {Item[]} items - The current items
 * @param {string} sku - The SKU being restocked
 * @param {number} amount - How many to add
 * @returns {Item[]} - The updated items
 */
export function restock(items: Item[], sku: string, amount: number): Item[] {
  const found = findBySku(items, sku);
  if (!found) {
    return [...items, { sku, qty: amount }];
  }
  return items.map(i => i.sku === sku ? { ...i, qty: i.qty + amount } : i);
}

/**
 * Add up qty x price for every item. Items without a price count as 0.
 * @param {Item[]} items - The items to add up
 * @returns {number} - The total value
 */
export function totalValue(items: Item[]): number {
  let total = 0;
  for (const i of items) {
    total += i.qty * (i.price ?? 0);
  }
  return total;
}

/**
 * List the SKUs of items whose quantity is below the threshold.
 * If threshold is not given, LOW_STOCK_DEFAULT is used.
 * @param {Item[]} items - The items to check
 * @param {number} [threshold] - The quantity below which an item counts as low
 * @returns {string[]} - The SKUs of the low-stock items, in the original order
 */
export function lowStock(items: Item[], threshold?: number): string[] {
  const limit = threshold ?? LOW_STOCK_DEFAULT;
  return items.filter(i => i.qty < limit).map(i => i.sku);
}

/**
 * Build an object mapping each SKU to its quantity.
 * @param {Item[]} items - The items
 * @returns {Record<string, number>} - SKU to quantity
 */
export function skuQuantities(items: Item[]): Record<string, number> {
  const map: Record<string, number> = {};
  for (const i of items) {
    map[i.sku] = i.qty;
  }
  return map;
}
