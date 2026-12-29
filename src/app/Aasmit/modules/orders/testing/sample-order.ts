import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { Order } from '../models/order.model';

const ring = SAMPLE_PRODUCTS.find(({ id }) => id === 'blue-stone-ring')!;

/** Test order: two rings at ₹699, ₹98 off, free shipping. Total ₹1,300. */
export function sampleOrder(changes: Partial<Order> = {}): Order {
  return {
    id: 'AAS-TEST',
    checkoutId: 'CHK-TEST',
    customerId: 'sample-shopper',
    sellerId: 'aasmit',
    address: {
      fullName: 'Test Shopper',
      phone: '9000000000',
      line1: '1 Test Road',
      line2: '',
      city: 'Pune',
      state: 'Maharashtra',
      pinCode: '411001',
    },
    lines: [
      {
        productId: ring.id,
        variantId: ring.variants[0].id,
        name: ring.name,
        color: ring.variants[0].color,
        artwork: ring.artwork,
        price: ring.price,
        quantity: 2,
        discount: 98,
        commissionPercent: 10,
      },
    ],
    shipping: 0,
    paymentMethod: 'cash-on-delivery',
    status: 'placed',
    events: [{ status: 'placed', on: '2026-12-23T10:00:00.000Z' }],
    ...changes,
  };
}

/** Moves an order from placed to delivered through every step. */
export function deliver(
  orders: { advance(id: string, status: Order['status'], shipment?: Order['shipment']): void },
  id = 'AAS-TEST',
): void {
  orders.advance(id, 'confirmed');
  orders.advance(id, 'packed');
  orders.advance(id, 'shipped', { courierName: 'Test Courier', trackingNumber: 'T1' });
  orders.advance(id, 'out-for-delivery');
  orders.advance(id, 'delivered');
}
