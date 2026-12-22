import { TestBed } from '@angular/core/testing';
import { CashDepositService } from '@logistic/services/cash-deposit.service';
import { PayoutService } from '@seller/services/payout.service';
import { RefundService } from '@users/services/refund.service';
import { TEST_ORDERS } from '../data/test-orders.data';
import { OrderService } from './order.service';
import { TestOrderService } from './test-order.service';

describe('TestOrderService', () => {
  it('gives every payment page something to do', () => {
    localStorage.clear();
    const service = TestBed.inject(TestOrderService);
    service.add();
    service.add();
    expect(TestBed.inject(OrderService).orders().length).toBe(TEST_ORDERS.length);
    const cash = TestBed.inject(CashDepositService);
    expect(cash.toCollect()).toBeGreaterThan(0);
    expect(cash.inHand().length).toBe(1);
    expect(TestBed.inject(PayoutService).total('meera-crafts', 'ready')).toBeGreaterThan(0);
    const states = TestBed.inject(RefundService)
      .refunds()
      .map(({ state }) => state)
      .sort();
    expect(states).toEqual(['due', 'needs-account']);
  });
});
