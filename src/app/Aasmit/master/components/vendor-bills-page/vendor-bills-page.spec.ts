import { fakeApi } from '@shared/testing/fake-api';
import { clickText, render } from '@shared/testing/render';
import { VendorBillsPage } from './vendor-bills-page';

describe('VendorBillsPage', () => {
  const bill = {
    vendorBillId: 4,
    purchaseOrderNumber: 'PO-11',
    invoiceNumber: 'INV-1',
    goods: 1000,
    tax: 50,
    total: 1050,
    status: 'sent',
    statusReason: '',
    sentAt: '2026-12-20T10:00:00Z',
    dueOn: '2027-01-19',
    isLate: false,
    reference: '',
    vendorName: 'Shree Textiles',
    bankAccount: null,
  };

  it('approves a bill and checks a bank account', async () => {
    fakeApi()
      .on('GET /master/vendor-bills', { items: [bill], total: 1 })
      .on('GET /master/vendor-bills/bank-accounts', [
        {
          vendorId: 3,
          vendorName: 'Shree Textiles',
          holderName: 'Shree',
          accountNumber: '123456789012',
          ifsc: 'TEST0000001',
          isVerified: false,
          changedAt: '2026-12-20T10:00:00Z',
        },
      ])
      .on('POST /master/vendor-bills/4/approve', bill)
      .on('POST /master/vendor-bills/bank-accounts/3/verify');
    const { fixture, element } = await render(VendorBillsPage);
    clickText(element, 'Approve');
    await fixture.whenStable();
    clickText(element, 'Mark as checked');
    await fixture.whenStable();
    expect(fakeApi().bodies('POST /master/vendor-bills/4/approve').length).toBe(1);
    expect(fakeApi().bodies('POST /master/vendor-bills/bank-accounts/3/verify')).toEqual([
      { changedAt: '2026-12-20T10:00:00Z' },
    ]);
  });

  it('pays only after the bank account was checked', async () => {
    fakeApi().on('GET /master/vendor-bills', {
      items: [{ ...bill, status: 'approved' }],
      total: 1,
    });
    const { element } = await render(VendorBillsPage);
    expect(element.textContent).toContain('Check the bank account of the vendor first.');
    expect(element.querySelector('app-reference-form')).toBeNull();
  });
});
