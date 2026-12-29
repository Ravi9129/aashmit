export interface SellerPerformance {
  orders: number;
  /** Percent of the orders. */
  late: number;
  cancelled: number;
  returned: number;
  /** Average stars of the products, 0 without reviews. */
  rating: number;
  reviews: number;
}

export interface CourierPerformance {
  name: string;
  parcels: number;
  delivered: number;
  onTheWay: number;
  failedTries: number;
  /** Percent of the delivered parcels, or null when nothing was delivered. */
  onTime: number | null;
}

export interface VendorPerformance {
  id: string;
  name: string;
  orders: number;
  /** Percent of the sent orders that left in time, or null. */
  onTime: number | null;
  received: number;
  damaged: number;
}
