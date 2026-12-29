import { rupees } from '@shared/utils/rupees';
import { Coupon } from '../models/coupon.model';

/** The rules of a coupon in one line, for the team. */
export function describeCoupon(coupon: Coupon): string {
  const { kind, value, minimumOrder, maximumDiscount, department, expiresOn } = coupon;
  return [
    kind === 'percent' ? `${value}% off` : `${rupees(value)} off`,
    minimumOrder && `orders from ${rupees(minimumOrder)}`,
    kind === 'percent' && maximumDiscount && `up to ${rupees(maximumDiscount)}`,
    department && `only ${department.replaceAll('-', ' ')}`,
    coupon.seller && `only products of ${coupon.seller.name}, paid by the seller`,
    coupon.oncePerCustomer && 'once for each shopper',
    expiresOn && `last day ${expiresOn}`,
  ]
    .filter(Boolean)
    .join(', ');
}
