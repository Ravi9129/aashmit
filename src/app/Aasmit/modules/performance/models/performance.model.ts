export interface SellerPerformance {
  orders: number;
  /** Percent of the orders. */
  latePercent: number;
  cancelledPercent: number;
  returnedPercent: number;
  /** More than the master team accepts. */
  isOftenLate: boolean;
  isOftenCancelled: boolean;
  isOftenReturned: boolean;
  /** Average stars of the products, 0 without reviews. */
  rating: number;
  reviewCount: number;
  advice: string[];
}

export interface TeamSellerPerformance extends SellerPerformance {
  sellerId: number;
  storeName: string;
}

export interface CourierPerformance {
  courierName: string;
  parcels: number;
  delivered: number;
  onTheWay: number;
  failedTries: number;
  /** Percent of the delivered parcels, or null when nothing was delivered. */
  onTimePercent: number | null;
}

export interface VendorPerformance {
  vendorId: number;
  vendorName: string;
  orders: number;
  /** Percent of the sent orders that left in time, or null. */
  onTimePercent: number | null;
  goodPieces: number;
  damagedPieces: number;
}
