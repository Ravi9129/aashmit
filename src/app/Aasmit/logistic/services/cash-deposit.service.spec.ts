import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { CashDepositService } from './cash-deposit.service';

describe('CashDepositService', () => {
  it('follows the cash until Aasmit has it', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    const service = TestBed.inject(CashDepositService);
    const order = () => orders.orderById('AAS-TEST')!;
    orders.place(sampleOrder());
    expect(service.inHand()).toEqual([]);
    deliver(orders);
    expect(service.inHand()).toEqual([
      { courierName: 'Test Courier', orderIds: ['AAS-TEST'], amount: 1300 },
    ]);
    service.deposit('Test Courier', 'SLIP1');
    expect(service.inHand()).toEqual([]);
    expect(service.isMoneyReceived(order())).toBe(false);
    service.reject(service.deposits()[0].id, 'Not in the bank');
    expect(service.inHand().length).toBe(1);
    service.deposit('Test Courier', 'SLIP2');
    service.confirm(service.deposits().find(({ status }) => status === 'sent')!.id);
    expect(service.isMoneyReceived(order())).toBe(true);
    expect(service.total('received')).toBe(1300);
  });

  it('does not ask the courier for money paid by UPI', () => {
    localStorage.clear();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    orders.collect('AAS-TEST', 'upi');
    deliver(orders);
    const service = TestBed.inject(CashDepositService);
    expect(service.inHand()).toEqual([]);
    expect(service.isMoneyReceived(orders.orderById('AAS-TEST')!)).toBe(true);
  });
});
