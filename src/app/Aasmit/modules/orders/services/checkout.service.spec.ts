import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { CartService } from '@modules/products/services/cart.service';
import { CatalogService } from '@modules/products/services/catalog.service';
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
    expect(placed.reduce((sum, order) => sum + orders.totals(order).total, 0)).toBe(total);
    expect(TestBed.inject(CartService).count()).toBe(0);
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
});
