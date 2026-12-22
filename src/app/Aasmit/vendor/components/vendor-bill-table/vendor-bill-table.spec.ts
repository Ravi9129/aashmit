import { TestBed } from '@angular/core/testing';
import { clickText, fill, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { VendorBillService } from '../../services/vendor-bill.service';
import { VendorBillTable } from './vendor-bill-table';

describe('VendorBillTable', () => {
  it('lets the master team approve and record the payment', async () => {
    localStorage.clear();
    stubDialog();
    const service = TestBed.inject(VendorBillService);
    service.send('sample-vendor', {
      purchaseOrderId: 'PO-SAMPLE-2',
      invoiceNumber: 'INV-1',
      tax: 0,
    });
    const { fixture, element } = await render(VendorBillTable, { bills: service.bills() });
    expect(element.textContent).not.toContain('Approve');
    fixture.componentRef.setInput('mayDecide', true);
    await fixture.whenStable();
    clickText(element, 'Approve');
    fixture.componentRef.setInput('bills', service.bills());
    await fixture.whenStable();
    fill(element, 'app-reference-form input', 'UTR1');
    clickText(element, 'Save as paid');
    expect(service.bills()[0].status).toBe('paid');
  });
});
