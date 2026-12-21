export type OrderStatus = 'Delivered' | 'Shipped' | 'Processing';

export interface Order {
  id: string;
  /** ISO date. */
  placedOn: string;
  itemCount: number;
  total: number;
  status: OrderStatus;
}

export interface Account {
  orders: Order[];
}
