import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { samplePurchaseOrder } from '../../testing/sample-purchase-order';
import { VendorPaymentsPage } from './vendor-payments-page';

describe('VendorPaymentsPage', () => {
  it('sends a bill for good pieces', async () => {
    fakeApi()
      .on('GET /vendor/bills/billable', [
        samplePurchaseOrder({ status: 'received', goodPieces: 8, damagedPieces: 2 }),
      ])
      .on('POST /vendor/bills', {});
    const { fixture, element } = await render(VendorPaymentsPage);
    expect(element.textContent).toContain('PO-11, ₹960');
    fill(element, 'select', '11');
    fill(element, 'app-vendor-bill-form input', 'INV-1');
    clickText(element, 'Send bill');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /vendor/bills')).toEqual([
      { purchaseOrderId: 11, invoiceNumber: 'INV-1', tax: 0 },
    ]);
  });
});
