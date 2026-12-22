import { TestBed } from '@angular/core/testing';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { clickText, render } from '@shared/testing/render';
import { SessionService } from '@users/core/services/session.service';
import { PayoutService } from '../../services/payout.service';
import { SellerPaymentsPage } from './seller-payments-page';

describe('SellerPaymentsPage', () => {
  const open = async (accountId: string) => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({ role: 'seller', name: 'S', accountId });
    TestBed.inject(MarketplaceSettingsService).update({ payoutHoldDays: 0 });
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder({ sellerId: accountId }));
    orders.collect('AAS-TEST', 'upi');
    deliver(orders);
    return render(SellerPaymentsPage);
  };

  it('asks for the money that is ready', async () => {
    const { fixture, element } = await open('meera-crafts');
    expect(element.textContent).toContain('-₹140');
    clickText(element, 'Ask for payment');
    await fixture.whenStable();
    expect(TestBed.inject(PayoutService).payouts()[0]).toMatchObject({
      amount: 1258,
      status: 'requested',
    });
  });

  it('has no payout for our own store', async () => {
    const { element } = await open('aasmit');
    expect(element.textContent).not.toContain('Ask for payment');
    expect(element.textContent).toContain('₹1,398');
  });
});
