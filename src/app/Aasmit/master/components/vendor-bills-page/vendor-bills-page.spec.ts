import { TestBed } from '@angular/core/testing';
import { clickText, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { VendorBankService } from '@vendor/services/vendor-bank.service';
import { VendorBillsPage } from './vendor-bills-page';

describe('VendorBillsPage', () => {
  it('checks a changed bank account', async () => {
    localStorage.clear();
    stubDialog();
    const bank = TestBed.inject(VendorBankService);
    bank.save('sample-vendor', {
      holderName: 'V',
      accountNumber: '000000000009',
      ifsc: 'TEST0000009',
    });
    const { element } = await render(VendorBillsPage);
    clickText(element, 'Mark as checked');
    expect(bank.accountOf('sample-vendor')?.isVerified).toBe(true);
  });
});
