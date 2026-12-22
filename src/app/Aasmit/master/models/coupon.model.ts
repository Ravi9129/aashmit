import { Department } from '@shared/models/product.model';

export interface Coupon {
  /** The code the shopper types, in capitals. */
  id: string;
  kind: 'percent' | 'amount';
  value: number;
  minimumOrder: number;
  /** Highest discount for a percent coupon. 0 means no limit. */
  maximumDiscount: number;
  /** Only for one department when set. */
  department?: Department;
  /** ISO date of the last valid day. */
  expiresOn?: string;
  isActive: boolean;
}
