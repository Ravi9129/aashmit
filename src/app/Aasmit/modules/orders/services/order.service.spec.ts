import { TestBed } from '@angular/core/testing';
import { ListedProductService } from '@modules/products/catalog/services/listed-product.service';
import { deliver, sampleOrder } from '../testing/sample-order';
import { OrderService } from './order.service';

describe('OrderService', () => {
  let service: OrderService;
  const stock = () =>
    TestBed.inject(ListedProductService).productById('blue-stone-ring')!.variants[0].stock;
  const status = () => service.orderById('AAS-TEST')?.status;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(OrderService);
  });

  it('takes stock when placed and gives it back when cancelled', () => {
    const before = stock();
    service.place(sampleOrder());
    expect(stock()).toBe(before - 2);
    service.cancel('AAS-TEST', 'Changed my mind');
    service.cancel('AAS-TEST', 'Again');
    expect(stock()).toBe(before);
    expect(status()).toBe('cancelled');
  });

  it('moves one step at a time and needs a courier to ship', () => {
    service.place(sampleOrder());
    service.advance('AAS-TEST', 'delivered');
    expect(status()).toBe('placed');
    service.advance('AAS-TEST', 'confirmed');
    service.advance('AAS-TEST', 'packed');
    service.advance('AAS-TEST', 'shipped');
    expect(status()).toBe('packed');
    service.advance('AAS-TEST', 'shipped', { courierName: 'C', trackingNumber: 'T' });
    expect(status()).toBe('shipped');
    service.cancel('AAS-TEST', 'Too late');
    expect(status()).toBe('shipped');
  });

  it('adds up the totals and keeps every step', () => {
    service.place(sampleOrder());
    deliver(service);
    const order = service.orderById('AAS-TEST')!;
    expect(service.totals(order)).toEqual({
      subtotal: 1398,
      discount: 98,
      offerDiscount: 0,
      onlineDiscount: 0,
      pointsDiscount: 0,
      giftFee: 0,
      shipping: 0,
      cashFee: 0,
      walletUsed: 0,
      total: 1300,
      value: 1300,
    });
    expect(service.paidFor(order.lines[0], 1)).toBe(650);
    expect(order.events.length).toBe(6);
    expect(service.deliveredOn(order)).toBeTruthy();
  });

  it('sends the parcel back after three failed tries', () => {
    localStorage.clear();
    const service = TestBed.inject(OrderService);
    service.place(sampleOrder({ status: 'out-for-delivery' }));
    service.failDelivery('AAS-TEST', 'Nobody was at home');
    service.failDelivery('AAS-TEST', 'Nobody was at home');
    expect(service.orderById('AAS-TEST')!.status).toBe('out-for-delivery');
    service.failDelivery('AAS-TEST', 'Nobody was at home');
    const order = service.orderById('AAS-TEST')!;
    expect(order.status).toBe('cancelled');
    expect(order.failedDeliveries).toHaveLength(3);
    service.failDelivery('AAS-TEST', 'Again');
    expect(service.orderById('AAS-TEST')!.failedDeliveries).toHaveLength(3);
  });
});
