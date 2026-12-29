import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { addDays } from '@shared/utils/dates';
import { PurchaseOrderService } from '@vendor/services/purchase-order.service';
import { EarningsService } from './earnings.service';

describe('EarningsService', () => {
  it('adds own sales, commission and fees, and takes off discounts', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const service = TestBed.inject(EarningsService);
    orders.place(sampleOrder({ shipping: 79 }));
    orders.place(sampleOrder({ id: 'B', sellerId: 'meera-crafts', sellerFee: 20 }));
    expect(service.summary(30).orders).toBe(0);
    deliver(orders);
    deliver(orders, 'B');
    // Commission is 10% of ₹1,398, rounded.
    expect(service.summary(30)).toMatchObject({
      orders: 2,
      ownSales: 1300,
      commission: 140,
      sellerFees: 20,
      charges: 79,
      discounts: 98,
      stockCost: 0,
      left: 1441,
    });
    expect(service.summary(30, addDays(new Date().toISOString(), 60)).orders).toBe(0);
  });

  it('counts only the good pieces of a vendor', () => {
    localStorage.clear();
    const purchase = TestBed.inject(PurchaseOrderService);
    purchase.setStatus('PO-SAMPLE-1', 'accepted');
    purchase.setStatus('PO-SAMPLE-1', 'dispatched');
    purchase.receive('PO-SAMPLE-1', { goodPieces: 40, damagedPieces: 10, note: '' });
    expect(TestBed.inject(EarningsService).summary(30).stockCost).toBe(40 * 260);
  });
});
