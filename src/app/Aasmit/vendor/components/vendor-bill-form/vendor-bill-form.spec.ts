import { clickText, fill, render } from '@shared/testing/render';
import { SAMPLE_PURCHASE_ORDERS } from '../../data/vendors.data';
import { VendorBillDetails } from '../../models/vendor-bill.model';
import { VendorBillForm } from './vendor-bill-form';

describe('VendorBillForm', () => {
  it('sends the bill of a received order', async () => {
    const { fixture, element } = await render(VendorBillForm, {
      orders: [SAMPLE_PURCHASE_ORDERS[1]],
    });
    const sent: VendorBillDetails[] = [];
    fixture.componentInstance.sent.subscribe((details) => sent.push(details));
    clickText(element, 'Send bill');
    expect(sent).toEqual([]);
    fill(element, 'select', 'PO-SAMPLE-2');
    fill(element, 'input', 'INV-1');
    clickText(element, 'Send bill');
    expect(sent).toEqual([{ purchaseOrderId: 'PO-SAMPLE-2', invoiceNumber: 'INV-1', tax: 0 }]);
  });
});
