import { TestBed } from '@angular/core/testing';
import { VendorBankService } from './vendor-bank.service';

describe('VendorBankService', () => {
  it('needs a new check after a change', () => {
    localStorage.clear();
    const service = TestBed.inject(VendorBankService);
    service.save('v1', { holderName: 'V', accountNumber: '000000000004', ifsc: 'TEST0000004' });
    expect(service.accountOf('v1')?.isVerified).toBe(false);
    service.verify('v1');
    expect(service.accountOf('v1')?.isVerified).toBe(true);
  });
});
