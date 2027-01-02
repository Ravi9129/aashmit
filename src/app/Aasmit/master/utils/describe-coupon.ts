import { rupees } from '@shared/utils/rupees';
import { DepartmentChoice } from '@seller/models/department-choice.model';
import { Coupon } from '../models/coupon.model';

/** The rules of a coupon in one line, for the team. */
export function describeCoupon(
  coupon: Coupon,
  departments: readonly DepartmentChoice[] = [],
): string {
  const { kind, value, minimumOrder, maximumDiscount, departmentId, expiresOn } = coupon;
  const department = departments.find((item) => item.departmentId === departmentId)?.label;
  return [
    kind === 'percent' ? `${value}% off` : `${rupees(value)} off`,
    minimumOrder && `orders from ${rupees(minimumOrder)}`,
    kind === 'percent' && maximumDiscount && `up to ${rupees(maximumDiscount)}`,
    departmentId && `only ${department?.toLowerCase() ?? 'one department'}`,
    coupon.storeName && `only products of ${coupon.storeName}, paid by the seller`,
    coupon.isOncePerCustomer && 'once for each shopper',
    expiresOn && `last day ${expiresOn}`,
  ]
    .filter(Boolean)
    .join(', ');
}
