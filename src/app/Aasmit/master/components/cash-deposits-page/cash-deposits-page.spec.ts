import { TestBed } from '@angular/core/testing';
import { CashDepositService } from '@logistic/services/cash-deposit.service';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { CashDepositsPage } from './cash-deposits-page';

describe('CashDepositsPage', () => {
  it('confirms a deposit', async () => {
    localStorage.clear();
    stubDialog();
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder());
    deliver(orders);
    const { fixture, element } = await render(CashDepositsPage);
    expect(element.textContent).toContain('Still with couriers');
    const cash = TestBed.inject(CashDepositService);
    cash.deposit('Test Courier', 'SLIP1');
    await fixture.whenStable();
    clickText(element, 'Money received');
    expect(cash.total('received')).toBe(1300);
  });
});
