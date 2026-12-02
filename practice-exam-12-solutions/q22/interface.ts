export type Status = 'pending' | 'shipped' | 'delivered';

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
}

export interface Order {
  id: number;
  customer: string;
  items: OrderItem[];
  status: Status;
  note?: string;
}
