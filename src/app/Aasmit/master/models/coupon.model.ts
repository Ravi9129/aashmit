export interface Coupon {
  couponId: number;
  /** What the shopper types, in capitals. */
  code: string;
  kind: 'percent' | 'amount';
  value: number;
  minimumOrder: number;
  /** Highest discount for a percent coupon. 0 means no limit. */
  maximumDiscount: number;
  /** Only for one department when set. */
  departmentId: number | null;
  /** Set when a seller gives and pays the discount. It works only for the products of that seller. */
  sellerId: number | null;
  storeName: string | null;
  isOncePerCustomer: boolean;
  /** Last valid day. */
  expiresOn: string | null;
  isActive: boolean;
}

export type CouponDraft = Omit<Coupon, 'couponId' | 'sellerId' | 'storeName'>;
