export type Category = 'Electronics' | 'Furniture' | 'Clothing' | 'Books';

export interface Item {
  itemId: number;
  sku: string;
  name: string;
  category: Category;
  quantity: number;
  unitPrice: number;
}

const items: Item[] = [];

export function itemAdd(sku: string, name: string, category: string, quantity: number, unitPrice: number) {
  // TODO: complete me
  return { itemId: 0 };
}

export function itemList() {
  return { items: [...items] };
}

export function itemSearch(category?: string, maxPrice?: number, inStockOnly?: boolean) {
  // TODO: complete me
  return { items: [] };
}

export function itemRemove(itemId: number) {
  // TODO: complete me
  return {};
}

export function clear() {
  items.length = 0;
  return {};
}
