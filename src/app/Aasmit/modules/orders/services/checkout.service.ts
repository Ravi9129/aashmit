import { computed, inject, Injectable, signal } from '@angular/core';
import { CouponService } from '@master/services/coupon.service';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { CustomerCareService } from '@modules/customer-care/services/customer-care.service';
import { DeliveryAreaService } from '@modules/delivery/services/delivery-area.service';
import { DeliveryChoice } from '@modules/delivery/models/delivery-choice.model';
import { MembershipService } from '@modules/membership/services/membership.service';
import { CartItem } from '@modules/products/bag/models/cart-item.model';
import { CartService } from '@modules/products/bag/services/cart.service';
import { QuantityOfferService } from '@modules/quantity-offers/services/quantity-offer.service';
import { RewardPointService } from '@modules/rewards/services/reward-point.service';
import { WalletService } from '@modules/wallet/services/wallet.service';
import { addDays } from '@shared/utils/dates';
import { createId } from '@shared/utils/create-id';
import { pictureOf } from '@shared/utils/product-variants';
import { SessionService } from '@users/core/services/session.service';
import {
  OnlinePayment,
  Order,
  OrderTotals,
  PaymentMethodId,
  PostalAddress,
} from '../models/order.model';
import { CashOnDeliveryService } from './cash-on-delivery.service';
import { OrderNumberService } from './order-number.service';
import { OrderService } from './order.service';

const ANY_TIME: DeliveryChoice = { laterDays: 0, time: 'any' };

/** Points can pay up to half of the products. */
const MAX_POINTS_SHARE = 0.5;

/** Turns the bag into orders, one for each seller. */
@Injectable({ providedIn: 'root' })
export class CheckoutService {
  private readonly cart = inject(CartService);
  private readonly coupon = inject(CouponService);
  private readonly cashOnDelivery = inject(CashOnDeliveryService);
  private readonly order = inject(OrderService);
  private readonly orderNumber = inject(OrderNumberService);
  private readonly settings = inject(MarketplaceSettingsService);
  private readonly deliveryArea = inject(DeliveryAreaService);
  private readonly rewardPoint = inject(RewardPointService);
  private readonly quantityOffer = inject(QuantityOfferService);
  private readonly wallet = inject(WalletService);
  private readonly membership = inject(MembershipService);
  private readonly customerCare = inject(CustomerCareService);
  private readonly customerId = inject(SessionService).customerId;

  private readonly couponCode = signal('');
  /** Codes this shopper already used, for coupons that work once. */
  readonly usedCodes = computed(() =>
    this.order
      .ordersByCustomer(this.customerId())
      .flatMap(({ status, couponCode }) =>
        couponCode && status !== 'cancelled' ? [couponCode] : [],
      ),
  );
  /** Why the last code was not taken while another coupon stays applied. */
  readonly rejectedCoupon = signal('');
  /** Checked again whenever the bag changes. */
  readonly couponCheck = computed(() => {
    const code = this.couponCode();
    return code ? this.coupon.check(code, this.cart.items(), this.usedCodes()) : null;
  });

  /** Message for the gift card, or null when it is not a gift. */
  readonly giftMessage = signal<string | null>(null);
  /** A few words for the courier. */
  readonly deliveryNote = signal('');
  readonly deliveryChoice = signal<DeliveryChoice>(ANY_TIME);
  readonly isUsingWallet = signal(false);
  readonly walletBalance = computed(() => this.wallet.balance(this.customerId()));
  readonly isUsingPoints = signal(false);
  readonly pointBalance = computed(() => this.rewardPoint.balance(this.customerId()));

  private readonly chosenMethod = signal<PaymentMethodId>('cash-on-delivery');

  /** Share of "Buy more, save more" for each line of the bag. */
  private readonly offerShares = computed(() => {
    const items = this.cart.items();
    const amounts = items.map(({ product, quantity }) => product.price * quantity);
    return this.share(
      this.quantityOffer.discount(this.cart.count(), this.cart.subtotal()),
      amounts,
    );
  });

  /** Bag, offers, coupon, points, delivery and gift packing, without the cash charge. */
  private readonly amounts = computed(() => {
    const check = this.couponCheck();
    const subtotal = this.cart.subtotal();
    const offerDiscount = this.offerShares().reduce((sum, part) => sum + part, 0);
    // A coupon can never take more than what is left of the products it covers.
    const covered = this.couponAmounts(this.cart.items()).reduce((sum, amount) => sum + amount, 0);
    const discount = check?.coupon ? Math.min(check.discount, covered) : 0;
    const shipping = this.cart.shipping();
    const pointsDiscount = this.isUsingPoints()
      ? Math.min(
          this.pointBalance(),
          Math.floor((subtotal - offerDiscount - discount) * MAX_POINTS_SHARE),
        )
      : 0;
    const { giftWrap, giftWrapFee } = this.settings.settings();
    const isGift = giftWrap && this.giftMessage() !== null;
    const giftFee = isGift ? giftWrapFee : 0;
    return {
      subtotal,
      offerDiscount,
      discount,
      pointsDiscount,
      shipping,
      giftFee,
      isGift,
      total: subtotal - offerDiscount - discount - pointsDiscount + shipping + giftFee,
    };
  });

  /** What paying before delivery saves, whatever the shopper chose. */
  readonly onlineDiscount = computed(() => {
    const { subtotal, offerDiscount, discount, pointsDiscount } = this.amounts();
    const products = subtotal - offerDiscount - discount - pointsDiscount;
    return Math.floor((products * this.settings.settings().onlineDiscountPercent) / 100);
  });

  /** The wallet pays everything, so nothing is left for cash or an online payment. */
  readonly isPaidByWallet = computed(
    () =>
      this.isUsingWallet() &&
      this.cart.count() > 0 &&
      this.walletBalance() >= this.amounts().total - this.onlineDiscount(),
  );

  /** Why cash on delivery is not possible for this bag, or null. */
  readonly cashProblem = computed(() =>
    this.customerCare.careFor(this.customerId()).isCashOnDeliveryBlocked
      ? 'Cash on delivery is not available for your account.'
      : this.cashOnDelivery.problem(
          this.cart.items().map(({ product }) => product),
          this.amounts().total,
        ),
  );

  /** The choice of the shopper, or the other way when that one is not possible. */
  readonly paymentMethod = computed<PaymentMethodId>(() => {
    if (this.isPaidByWallet()) return 'online';
    const { onlinePayment } = this.settings.settings();
    if (!onlinePayment) return 'cash-on-delivery';
    return this.cashProblem() ? 'online' : this.chosenMethod();
  });

  readonly totals = computed<OrderTotals>(() => {
    const { isGift: _isGift, ...amounts } = this.amounts();
    const isCash = this.paymentMethod() === 'cash-on-delivery';
    const cashFee = isCash ? this.settings.settings().cashOnDeliveryFee : 0;
    const onlineDiscount = isCash ? 0 : this.onlineDiscount();
    const value = amounts.total + cashFee - onlineDiscount;
    const walletUsed = this.isUsingWallet() ? Math.min(this.walletBalance(), value) : 0;
    return { ...amounts, onlineDiscount, cashFee, walletUsed, total: value - walletUsed, value };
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
    const next = code.trim();
    const { coupon, problem } = next
      ? this.coupon.check(next, this.cart.items(), this.usedCodes())
      : {};
    const keepsCurrent = !!next && !coupon && !!this.couponCheck()?.coupon;
    this.rejectedCoupon.set(keepsCurrent ? `${next.toUpperCase()}: ${problem}` : '');
    if (!keepsCurrent) this.couponCode.set(next);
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
    const delivery = this.deliveryArea.check(address.pinCode);
    if (!delivery.arrivesOn) return null;
    const checkoutId = createId('CHK');
    const placed = new Date().toISOString();
    const items = this.cart.items();
    const { shipping, cashFee, discount, pointsDiscount, onlineDiscount, giftFee, walletUsed } =
      this.totals();
    const { sellerOrderFee } = this.settings.settings();
    const rewardPercent = this.membership.rewardPercent(customerId);
    const { laterDays, time } = this.deliveryChoice();
    const expectedBy = addDays(delivery.arrivesOn.toISOString(), laterDays).toISOString();
    const isGift = this.amounts().isGift;
    const giftMessage = this.giftMessage()?.trim() ?? '';
    const offers = this.offerShares();
    const coupons = this.share(discount, this.couponAmounts(items));
    const points = this.share(
      pointsDiscount,
      items.map(
        ({ product, quantity }, index) => product.price * quantity - offers[index] - coupons[index],
      ),
    );
    const online = this.share(
      onlineDiscount,
      items.map(
        ({ product, quantity }, index) =>
          product.price * quantity - offers[index] - coupons[index] - points[index],
      ),
    );
    const sellerIds = [...new Set(items.map(({ product }) => product.sellerId))];
    const coupon = discount ? this.couponCheck()?.coupon : undefined;

    const firstNumber = this.orderNumber.next();
    const orders = sellerIds.map((sellerId, index): Order => ({
      id: this.orderNumber.orderId(
        firstNumber + index,
        items.filter(({ product }) => product.sellerId === sellerId),
      ),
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
                discount:
                  offers[position] + coupons[position] + points[position] + online[position],
                ...(coupon?.seller && { sellerDiscount: coupons[position] }),
                commissionPercent: this.settings.commissionPercent(product.categorySlug),
              },
            ]
          : [],
      ),
      // One delivery charge for the whole bag, shown on the first order.
      shipping: index === 0 ? shipping : 0,
      couponCode: coupon?.id,
      offerDiscount: items.reduce(
        (sum, { product }, position) =>
          product.sellerId === sellerId ? sum + offers[position] : sum,
        0,
      ),
      onlineDiscount: items.reduce(
        (sum, { product }, position) =>
          product.sellerId === sellerId ? sum + online[position] : sum,
        0,
      ),
      pointsUsed: items.reduce(
        (sum, { product }, position) =>
          product.sellerId === sellerId ? sum + points[position] : sum,
        0,
      ),
      rewardPercent,
      ...(isGift && { gift: { message: giftMessage, fee: index === 0 ? giftFee : 0 } }),
      deliveryNote: this.deliveryNote().trim(),
      expectedBy,
      deliveryTime: time,
      cashFee: index === 0 ? cashFee : 0,
      sellerFee: sellerOrderFee,
      paymentMethod,
      onlinePayment,
      status: 'placed',
      events: [{ status: 'placed', on: placed }],
    }));

    // The wallet pays the first orders completely, then a part of the next one.
    let walletLeft = walletUsed;
    for (const order of orders) {
      const used = Math.min(walletLeft, this.order.totals(order).value);
      walletLeft -= used;
      this.order.place({ ...order, walletUsed: used });
    }
    this.cart.clear();
    this.couponCode.set('');
    this.giftMessage.set(null);
    this.isUsingPoints.set(false);
    this.isUsingWallet.set(false);
    this.deliveryNote.set('');
    this.deliveryChoice.set(ANY_TIME);
    return checkoutId;
  }

  /** What is left to pay for each line that the coupon covers, or 0. */
  private couponAmounts(items: readonly CartItem[]): number[] {
    const coupon = this.couponCheck()?.coupon;
    return items.map(({ product, quantity }, index) =>
      coupon && this.coupon.covers(coupon, product)
        ? product.price * quantity - this.offerShares()[index]
        : 0,
    );
  }

  /** Splits a discount over the lines by their price. The last line takes the rounding. */
  private share(discount: number, amounts: readonly number[]): number[] {
    const total = amounts.reduce((sum, amount) => sum + amount, 0);
    const last = amounts.reduce((found, amount, index) => (amount > 0 ? index : found), -1);
    let left = discount;
    return amounts.map((amount, index) => {
      if (!amount) return 0;
      const part = index === last ? left : Math.floor((discount * amount) / total);
      left -= part;
      return part;
    });
  }
}
