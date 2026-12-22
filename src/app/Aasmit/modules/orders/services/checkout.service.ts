import { computed, inject, Injectable, signal } from '@angular/core';
import { CouponService } from '@master/services/coupon.service';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { CartItem } from '@modules/products/models/cart-item.model';
import { CartService } from '@modules/products/services/cart.service';
import { createId } from '@shared/utils/create-id';
import { pictureOf } from '@shared/utils/product-variants';
import {
  OnlinePayment,
  Order,
  OrderTotals,
  PaymentMethodId,
  PostalAddress,
} from '../models/order.model';
import { CashOnDeliveryService } from './cash-on-delivery.service';
import { OrderService } from './order.service';

/** Turns the bag into orders, one for each seller. */
@Injectable({ providedIn: 'root' })
export class CheckoutService {
  private readonly cart = inject(CartService);
  private readonly coupon = inject(CouponService);
  private readonly cashOnDelivery = inject(CashOnDeliveryService);
  private readonly order = inject(OrderService);
  private readonly settings = inject(MarketplaceSettingsService);

  private readonly couponCode = signal('');
  /** Checked again whenever the bag changes. */
  readonly couponCheck = computed(() => {
    const code = this.couponCode();
    return code ? this.coupon.check(code, this.cart.items()) : null;
  });

  private readonly chosenMethod = signal<PaymentMethodId>('cash-on-delivery');

  /** Bag, coupon and delivery, without the cash charge. */
  private readonly amounts = computed(() => {
    const check = this.couponCheck();
    const subtotal = this.cart.subtotal();
    const discount = check?.coupon ? check.discount : 0;
    const shipping = this.cart.shipping();
    return { subtotal, discount, shipping, total: subtotal - discount + shipping };
  });

  /** Why cash on delivery is not possible for this bag, or null. */
  readonly cashProblem = computed(() =>
    this.cashOnDelivery.problem(
      this.cart.items().map(({ product }) => product),
      this.amounts().total,
    ),
  );

  /** The choice of the shopper, or the other way when that one is not possible. */
  readonly paymentMethod = computed<PaymentMethodId>(() => {
    const { onlinePayment } = this.settings.settings();
    if (!onlinePayment) return 'cash-on-delivery';
    return this.cashProblem() ? 'online' : this.chosenMethod();
  });

  readonly totals = computed<OrderTotals>(() => {
    const amounts = this.amounts();
    const cashFee =
      this.paymentMethod() === 'cash-on-delivery' ? this.settings.settings().cashOnDeliveryFee : 0;
    return { ...amounts, cashFee, total: amounts.total + cashFee };
  });

  /** Why the order cannot be placed now, or null. */
  readonly problem = computed(() => {
    if (!this.cart.count()) return 'Your bag is empty.';
    return this.paymentMethod() === 'cash-on-delivery' ? this.cashProblem() : null;
  });

  choosePayment(method: PaymentMethodId): void {
    this.chosenMethod.set(method);
  }

  applyCoupon(code: string): void {
    this.couponCode.set(code.trim());
  }

  /**
   * Returns the checkout id, or null when something stops the order. An online order needs the
   * payment first.
   */
  placeOrders(
    customerId: string,
    address: PostalAddress,
    onlinePayment?: OnlinePayment,
  ): string | null {
    const paymentMethod = this.paymentMethod();
    if (this.problem() || (paymentMethod === 'online') !== !!onlinePayment) return null;
    const checkoutId = createId('CHK');
    const placed = new Date().toISOString();
    const items = this.cart.items();
    const discounts = this.shareDiscount(items);
    const sellerIds = [...new Set(items.map(({ product }) => product.sellerId))];
    const { shipping, cashFee } = this.totals();
    const couponCode = this.totals().discount ? this.couponCheck()?.coupon?.id : undefined;

    const orders = sellerIds.map((sellerId, index): Order => ({
      id: createId('AAS'),
      checkoutId,
      customerId,
      sellerId,
      address,
      lines: items.flatMap(({ product, variant, quantity }, position) =>
        product.sellerId === sellerId
          ? [
              {
                productId: product.id,
                variantId: variant.id,
                name: product.name,
                color: variant.color,
                size: variant.size,
                ...pictureOf(product, variant.color),
                price: product.price,
                quantity,
                discount: discounts[position],
                commissionPercent: this.settings.commissionPercent(product.categorySlug),
              },
            ]
          : [],
      ),
      // One delivery charge for the whole bag, shown on the first order.
      shipping: index === 0 ? shipping : 0,
      couponCode,
      cashFee: index === 0 ? cashFee : 0,
      sellerFee: this.settings.settings().sellerOrderFee,
      paymentMethod,
      onlinePayment,
      status: 'placed',
      events: [{ status: 'placed', on: placed }],
    }));

    orders.forEach((order) => this.order.place(order));
    this.cart.clear();
    this.couponCode.set('');
    return checkoutId;
  }

  /** Splits the coupon over the lines it covers, by price. The last line takes the rounding. */
  private shareDiscount(items: readonly CartItem[]): number[] {
    const check = this.couponCheck();
    const amounts = items.map(({ product, quantity }) =>
      check?.coupon && this.coupon.covers(check.coupon, product.department)
        ? product.price * quantity
        : 0,
    );
    const total = amounts.reduce((sum, amount) => sum + amount, 0);
    const last = amounts.reduce((found, amount, index) => (amount > 0 ? index : found), -1);
    let left = this.totals().discount;
    return amounts.map((amount, index) => {
      if (!amount) return 0;
      const share = index === last ? left : Math.floor((this.totals().discount * amount) / total);
      left -= share;
      return share;
    });
  }
}
