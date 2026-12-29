import { TestBed } from '@angular/core/testing';
import { CashDepositService } from '@logistic/services/cash-deposit.service';
import { OrderService } from '@modules/orders/services/order.service';
import { ReturnRequestService } from '@modules/orders/services/return-request.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { addDays } from '@shared/utils/dates';
import { PayoutService } from './payout.service';
import { SellerBankService } from './seller-bank.service';

describe('PayoutService', () => {
  const seller = 'meera-crafts';
  const later = addDays(new Date().toISOString(), 8);
  let orders: OrderService;
  let service: PayoutService;

  beforeEach(() => {
    localStorage.clear();
    orders = TestBed.inject(OrderService);
    service = TestBed.inject(PayoutService);
    orders.place(sampleOrder({ sellerId: seller, sellerFee: 20 }));
  });

  const depositCash = () => {
    const cash = TestBed.inject(CashDepositService);
    cash.deposit('Test Courier', 'SLIP');
    cash.confirm(cash.deposits()[0].id);
  };

  it('pays once, after the cash arrived and the return days are over', () => {
    expect(service.earnings(seller)).toEqual([]);
    deliver(orders);
    expect(service.earnings(seller, later)[0].waitingFor).toContain('Cash');
    depositCash();
    expect(service.earnings(seller)[0].waitingFor).toContain('Return days');
    expect(service.request(seller)).toContain('Nothing is ready');
    expect(service.total(seller, 'ready', later)).toBe(1238);
    expect(service.request(seller, later)).toBeNull();
    expect(service.request(seller, later)).toContain('Nothing is ready');
    service.markPaid(service.payouts()[0].id, 'UTR1');
    expect(service.total(seller, 'paid', later)).toBe(1238);
  });

  it('makes the orders ready again when a request is rejected', () => {
    deliver(orders);
    depositCash();
    service.request(seller, later);
    service.reject(service.payouts()[0].id, 'Wrong account');
    expect(service.total(seller, 'ready', later)).toBe(1238);
  });

  it('needs a verified bank account', () => {
    expect(service.request('north-loom')).toContain('bank account first');
    TestBed.inject(SellerBankService).save(seller, {
      holderName: 'M',
      accountNumber: '000000000002',
      ifsc: 'TEST0000002',
    });
    expect(service.request(seller)).toContain('still checking');
  });

  it('waits for an open return, then leaves out refunded pieces', () => {
    deliver(orders);
    depositCash();
    const returns = TestBed.inject(ReturnRequestService);
    returns.request(orders.orderById('AAS-TEST')!, {
      lines: [
        {
          productId: 'blue-stone-ring',
          variantId: 'silver-and-blue',
          name: 'Ring',
          color: 'Silver and blue',
          quantity: 1,
        },
      ],
      reason: 'Damaged or faulty',
      note: '',
      resolution: 'refund',
    });
    expect(service.total(seller, 'ready', later)).toBe(0);
    const { id } = returns.requests()[0];
    for (const status of ['approved', 'picked-up', 'completed'] as const) {
      returns.setStatus(id, status);
    }
    expect(service.total(seller, 'ready', later)).toBe(609);
  });

  it('takes the own coupon of the seller from the earnings', () => {
    const order = orders.orderById('AAS-TEST')!;
    const lines = order.lines.map((line) => ({ ...line, sellerDiscount: 98 }));
    orders.place({ ...order, lines });
    deliver(orders);
    // ₹1,398 minus ₹98, minus 10% commission, minus the ₹20 fee.
    expect(service.earnings(seller)[0]).toMatchObject({
      sales: 1300,
      commission: 130,
      amount: 1150,
    });
  });
});
