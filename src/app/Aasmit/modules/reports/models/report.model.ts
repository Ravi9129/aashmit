export interface NamedAmount {
  name: string;
  amount: number;
  /** Pieces or orders, depending on the list. */
  count: number;
}

export interface DaySales {
  /** ISO date without time. */
  day: string;
  amount: number;
  orders: number;
}

export interface SalesReport {
  sales: number;
  orders: number;
  averageOrder: number;
  cancelled: number;
  returned: number;
  /** Oldest first, one entry for every day. */
  days: DaySales[];
  products: NamedAmount[];
  categories: NamedAmount[];
  payments: NamedAmount[];
}
