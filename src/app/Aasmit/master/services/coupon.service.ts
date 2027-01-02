import { rupees } from '@shared/utils/rupees';
import { computed, inject, Injectable } from '@angular/core';
import { CartItem } from '@modules/products/bag/models/cart-item.model';
import { LocalCollectionService } from '@shared/services/local-collection.service';
import { Product } from '@shared/models/product.model';
import { SAMPLE_COUPONS } from '../data/coupons.data';
import { Coupon } from '../models/coupon.model';

export type CouponCheck =
  { coupon: Coupon; discount: number; problem?: never } | { problem: string; coupon?: never };

@Injectable({ providedIn: 'root' })
export class CouponService {
  private readonly records = inject(LocalCollectionService).open<Coupon>('coupons', SAMPLE_COUPONS);

  readonly coupons = this.records.all;
  /** Active and not expired, for showing to shoppers. */
  readonly availableCoupons = computed(() =>
    this.coupons().filter((coupon) => coupon.isActive && !this.isExpired(coupon)),
  );

  save(coupon: Coupon): void {
    this.records.save(coupon);
  }

  setActive(id: string, isActive: boolean): void {
    this.records.update(id, { isActive });
  }

  /** Works out the discount for a bag, or says why the code cannot be used. */
  check(
    code: string,
    items: readonly CartItem[],
    usedCodes: readonly string[] = [],
    today = new Date(),
  ): CouponCheck {
    const coupon = this.records.find(code.trim().toUpperCase());
    if (!coupon?.isActive) return { problem: 'This code is not valid.' };
    if (this.isExpired(coupon, today)) {
      return { problem: 'This code has expired.' };
    }
    if (coupon.oncePerCustomer && usedCodes.includes(coupon.id)) {
      return { problem: 'You already used this code.' };
    }
    const eligible = items
      .filter(({ product }) => this.covers(coupon, product))
      .reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
    if (!eligible) {
      const { department = 'products', seller } = coupon;
      return {
        problem: `This code is only for ${department.replaceAll('-', ' ')}${seller ? ` of ${seller.name}` : ''}.`,
      };
    }
    if (eligible < coupon.minimumOrder) {
      const kind = coupon.department
        ? `${coupon.department.replaceAll('-', ' ')} products`
        : 'products';
      return {
        problem: `Add ${kind} worth ${rupees(coupon.minimumOrder)} or more to use this code.`,
      };
    }
    const amount =
      coupon.kind === 'percent' ? Math.round((eligible * coupon.value) / 100) : coupon.value;
    const limit = coupon.kind === 'percent' && coupon.maximumDiscount;
    return { coupon, discount: Math.min(amount, limit || eligible, eligible) };
  }

  /** Rupees still missing for this coupon. 0 when nothing in the bag fits or nothing is missing. */
  missing(coupon: Coupon, items: readonly CartItem[]): number {
    const eligible = items
      .filter(({ product }) => this.covers(coupon, product))
      .reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
    return eligible ? Math.max(coupon.minimumOrder - eligible, 0) : 0;
  }

  covers(
    { department, seller }: Coupon,
    product: Pick<Product, 'department' | 'sellerId'>,
  ): boolean {
    return (
      (!department || department === product.department) &&
      (!seller || seller.id === product.sellerId)
    );
  }

  private isExpired({ expiresOn }: Coupon, today = new Date()): boolean {
    return !!expiresOn && today.toISOString().slice(0, 10) > expiresOn;
  }
}
