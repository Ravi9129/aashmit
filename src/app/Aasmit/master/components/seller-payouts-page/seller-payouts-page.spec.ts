import { TestBed } from '@angular/core/testing';
import { OrderService } from '@modules/orders/services/order.service';
import { deliver, sampleOrder } from '@modules/orders/testing/sample-order';
import { PayoutService } from '@seller/services/payout.service';
import { clickText, fill, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { MarketplaceSettingsService } from '../../services/marketplace-settings.service';
import { SellerPayoutsPage } from './seller-payouts-page';

describe('SellerPayoutsPage', () => {
  it('records the payment a seller asked for', async () => {
    localStorage.clear();
    stubDialog();
    TestBed.inject(MarketplaceSettingsService).update({ payoutHoldDays: 0 });
    const orders = TestBed.inject(OrderService);
    orders.place(sampleOrder({ sellerId: 'meera-crafts' }));
    orders.collect('AAS-TEST', 'upi');
    deliver(orders);
    const payouts = TestBed.inject(PayoutService);
    payouts.request('meera-crafts');
    const { fixture, element } = await render(SellerPayoutsPage);
    expect(element.textContent).toContain('₹1,258');
    fill(element, 'app-reference-form input', 'UTR1');
    clickText(element, 'Save as paid');
    await fixture.whenStable();
    expect(payouts.payouts()[0]).toMatchObject({ status: 'paid', reference: 'UTR1' });
  });
});
