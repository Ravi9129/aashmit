/** A coupon that shoppers may see. */
export interface StoreCoupon {
  code: string;
  kind: 'percent' | 'amount';
  value: number;
  minimumOrder: number;
  /** Highest discount for a percent coupon. 0 means no limit. */
  maximumDiscount: number;
  departmentSlug: string | null;
  departmentLabel: string | null;
  sellerId: number | null;
  storeName: string | null;
  isOncePerCustomer: boolean;
  /** Last valid day. */
  expiresOn: string | null;
}

/** A lower price when the bag has enough pieces. */
export interface StoreQuantityOffer {
  pieces: number;
  percent: number;
}

export interface StoreOffers {
  coupons: StoreCoupon[];
  quantityOffers: StoreQuantityOffer[];
}
