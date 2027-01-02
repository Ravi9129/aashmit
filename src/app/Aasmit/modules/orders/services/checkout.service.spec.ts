import { CustomerCareService } from '@modules/customer-care/services/customer-care.service';
import { CouponService } from '@master/services/coupon.service';
import { GiftCardService } from '@modules/gift-cards/services/gift-card.service';
import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { DeliveryAreaService } from '@modules/delivery/services/delivery-area.service';
import { CartService } from '@modules/products/bag/services/cart.service';
import { CatalogService } from '@modules/products/catalog/services/catalog.service';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { sampleOrder } from '../testing/sample-order';
import { CheckoutService } from './checkout.service';
import { OrderService } from './order.service';

describe('CheckoutService', () => {
  const { address } = sampleOrder();
  let checkout: CheckoutService;
  let orders: OrderService;
  let settings: MarketplaceSettingsService;

  beforeEach(() => {
    localStorage.clear();
    checkout = TestBed.inject(CheckoutService);
    orders = TestBed.inject(OrderService);
    settings = TestBed.inject(MarketplaceSettingsService);
  });

  const add = (id: string, variantId?: string) =>
    TestBed.inject(CartService).add(TestBed.inject(CatalogService).productById(id)!, variantId);

  it('makes one order for each seller, and the amounts add up to the bag', () => {
    settings.update({ sellersAllowed: true, otherBrandsAllowed: true });
    add('zip-travel-hoodie', 'midnight-m');
    add('blue-stone-ring');
    add('meera-emerald-drops');
    checkout.applyCoupon('AASMIT10');
    const { total, discount } = checkout.totals();
    expect(discount).toBe(285);

    const checkoutId = checkout.placeOrders('me', address)!;
    const placed = orders.ordersByCheckout(checkoutId);
    expect(placed.map(({ sellerId }) => sellerId).sort()).toEqual(['aasmit', 'meera-crafts']);
    expect(placed.map(({ id }) => id).sort()).toEqual(['AA-C-10000001', 'AA-J-10000002']);
    expect(placed.reduce((sum, order) => sum + orders.totals(order).total, 0)).toBe(total);
    expect(TestBed.inject(CartService).count()).toBe(0);
  });

  it('keeps a working coupon when the next code is wrong', () => {
    add('zip-travel-hoodie', 'midnight-m');
    checkout.applyCoupon('AASMIT10');
    checkout.applyCoupon('nope');
    expect(checkout.couponCheck()?.coupon?.id).toBe('AASMIT10');
    expect(checkout.rejectedCoupon()).toContain('NOPE');
    checkout.applyCoupon('');
    expect(checkout.couponCheck()).toBeNull();
    expect(checkout.rejectedCoupon()).toBe('');
  });

  it('takes off the quantity offer, then the coupon, and saves both with the order', () => {
    add('zip-travel-hoodie', 'midnight-m');
    add('zip-travel-hoodie', 'midnight-m');
    add('blue-stone-ring');
    const { subtotal, offerDiscount } = checkout.totals();
    expect(offerDiscount).toBe(Math.round(subtotal * 0.05));
    checkout.applyCoupon('AASMIT10');
    const totals = checkout.totals();
    expect(totals.total).toBe(subtotal - offerDiscount - totals.discount);
    const [order] = orders.ordersByCheckout(checkout.placeOrders('me', address)!);
    expect(orders.totals(order)).toEqual(totals);
  });

  it('takes off the discount for paying online, and not for cash', () => {
    add('zip-travel-hoodie', 'midnight-m');
    add('blue-stone-ring');
    settings.update({ onlineDiscountPercent: 5 });
    const cash = checkout.totals();
    expect(cash.onlineDiscount).toBe(0);
    checkout.choosePayment('online');
    const totals = checkout.totals();
    expect(totals.onlineDiscount).toBe(Math.floor(cash.subtotal * 0.05));
    expect(totals.total).toBe(cash.total - totals.onlineDiscount);
    const payment = { kind: 'upi' as const, reference: 'T', paidOn: '2027-01-02T10:00:00.000Z' };
    const [order] = orders.ordersByCheckout(checkout.placeOrders('me', address, payment)!);
    expect(orders.totals(order)).toEqual(totals);
  });

  it('does not place an empty bag or one above the cash limit', () => {
    expect(checkout.placeOrders('me', address)).toBeNull();
    add('blue-stone-ring');
    settings.update({ cashOnDeliveryLimit: 500, onlinePayment: false });
    expect(checkout.problem()).toContain('₹500');
    expect(checkout.placeOrders('me', address)).toBeNull();
    settings.update({ cashOnDeliveryLimit: 0, cashOnDelivery: false });
    expect(checkout.problem()).toContain('switched off');
  });

  it('charges the cash fee once, and needs a payment for an online order', () => {
    add('blue-stone-ring');
    settings.update({ cashOnDeliveryFee: 40 });
    const { total } = checkout.totals();
    expect(checkout.totals().cashFee).toBe(40);
    checkout.choosePayment('online');
    expect(checkout.totals().total).toBe(total - 40);
    expect(checkout.placeOrders('me', address)).toBeNull();
    const payment = { kind: 'upi', reference: 'T1', paidOn: '2026-12-23' } as const;
    const [order] = orders.ordersByCheckout(checkout.placeOrders('me', address, payment)!);
    expect(order).toMatchObject({ paymentMethod: 'online', onlinePayment: payment, cashFee: 0 });
  });

  it('switches to online payment when cash is not possible', () => {
    add('blue-stone-ring');
    settings.update({ cashOnDeliveryLimit: 500 });
    expect(checkout.paymentMethod()).toBe('online');
    expect(checkout.problem()).toBeNull();
  });

  it('puts a jewellery coupon only on jewellery lines', () => {
    add('zip-travel-hoodie', 'midnight-m');
    add('temple-pendant-necklace');
    checkout.applyCoupon('SHINE150');
    const [order] = orders.ordersByCheckout(checkout.placeOrders('me', address)!);
    expect(order.lines.map(({ discount }) => discount)).toEqual([0, 150]);
    expect(order.couponCode).toBe('SHINE150');
  });

  it('takes points and gift packing into the order, and gives points back when cancelled', () => {
    const { customerId } = TestBed.inject(SessionService);
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const events = [
      { status: 'placed', on: '2026-01-01' },
      { status: 'delivered', on: '2026-01-02' },
    ] as const;
    orders.place(
      sampleOrder({
        customerId: customerId(),
        rewardPercent: 10,
        status: 'delivered',
        events: [...events],
      }),
    );
    expect(checkout.pointBalance()).toBe(130);
    add('blue-stone-ring');
    const { total } = checkout.totals();
    checkout.isUsingPoints.set(true);
    checkout.giftMessage.set('Happy birthday');
    expect(checkout.totals()).toMatchObject({ pointsDiscount: 130, giftFee: 49 });
    expect(checkout.totals().total).toBe(total - 130 + 49);
    const shown = checkout.totals().total;
    const [order] = orders.ordersByCheckout(checkout.placeOrders(customerId(), address)!);
    expect(orders.totals(order).total).toBe(shown);
    expect(order).toMatchObject({ pointsUsed: 130, gift: { message: 'Happy birthday' } });
    expect(checkout.pointBalance()).toBe(0);
    orders.cancel(order.id, 'Changed my mind');
    expect(checkout.pointBalance()).toBe(130);
  });

  it('does not send to an area that is switched off', () => {
    add('blue-stone-ring');
    TestBed.inject(DeliveryAreaService).setActive('pune', false);
    expect(checkout.placeOrders('me', address)).toBeNull();
    expect(TestBed.inject(CartService).count()).toBe(1);
  });

  /** Puts a gift card in the wallet of the shopper. */
  const fillWallet = (amount: number) => {
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    const cards = TestBed.inject(GiftCardService);
    const { id } = cards.create('x', { amount, recipientName: 'A', message: '' }, 'T1');
    cards.redeem(id, 'sample-shopper');
    checkout.isUsingWallet.set(true);
  };

  it('pays a part from the wallet and leaves the rest for cash', () => {
    fillWallet(300);
    settings.update({ cashOnDeliveryFee: 40 });
    add('blue-stone-ring');
    const totals = checkout.totals();
    expect(totals).toMatchObject({ walletUsed: 300, cashFee: 40, total: totals.value - 300 });
    const [order] = orders.ordersByCheckout(checkout.placeOrders('sample-shopper', address)!);
    expect(orders.totals(order)).toEqual(totals);
    expect(checkout.walletBalance()).toBe(0);
  });

  it('needs no other payment when the wallet pays everything, also with two sellers', () => {
    fillWallet(5000);
    settings.update({ cashOnDeliveryFee: 40, sellersAllowed: true, otherBrandsAllowed: true });
    add('blue-stone-ring');
    add('meera-emerald-drops');
    const { total, value, cashFee } = checkout.totals();
    expect([total, cashFee, checkout.isPaidByWallet()]).toEqual([0, 0, true]);
    const payment = {
      kind: 'wallet' as const,
      reference: 'W1',
      paidOn: '2026-12-29T10:00:00.000Z',
    };
    const id = checkout.placeOrders('sample-shopper', address, payment)!;
    const placed = orders.ordersByCheckout(id);
    expect(placed.map((order) => orders.totals(order).total)).toEqual([0, 0]);
    expect(checkout.walletBalance()).toBe(5000 - value);
  });

  it('takes a coupon of a seller only for that seller, and only once', () => {
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    settings.update({ sellersAllowed: true, otherBrandsAllowed: true });
    TestBed.inject(CouponService).save({
      id: 'MEERA50',
      kind: 'amount',
      value: 50,
      minimumOrder: 0,
      maximumDiscount: 0,
      seller: { id: 'meera-crafts', name: 'Meera Crafts' },
      oncePerCustomer: true,
      isActive: true,
    });
    add('blue-stone-ring');
    checkout.applyCoupon('MEERA50');
    expect(checkout.couponCheck()?.problem).toContain('Meera Crafts');
    add('meera-emerald-drops');
    expect(checkout.totals().discount).toBe(50);
    const placed = orders.ordersByCheckout(checkout.placeOrders('sample-shopper', address)!);
    const own = placed.find(({ sellerId }) => sellerId === 'meera-crafts')!;
    expect(own.lines[0].sellerDiscount).toBe(50);
    add('meera-emerald-drops');
    checkout.applyCoupon('MEERA50');
    expect(checkout.couponCheck()?.problem).toContain('already used');
  });

  it('asks for an online payment when the team stopped cash for this shopper', () => {
    TestBed.inject(SessionService).signIn(TEST_USERS[0]);
    TestBed.inject(CustomerCareService).setCashOnDelivery('sample-shopper', false);
    add('blue-stone-ring');
    expect(checkout.paymentMethod()).toBe('online');
    settings.update({ onlinePayment: false });
    expect(checkout.problem()).toContain('not available for your account');
  });
});
