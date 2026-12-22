import { TestBed } from '@angular/core/testing';
import { SellerBankService } from './seller-bank.service';

describe('SellerBankService', () => {
  it('needs a new check after a change', () => {
    localStorage.clear();
    const service = TestBed.inject(SellerBankService);
    const details = { holderName: 'M', accountNumber: '000000000002', ifsc: 'TEST0000002' };
    service.save('meera-crafts', details);
    expect(service.accountOf('meera-crafts')).toMatchObject({ ...details, isVerified: false });
    service.verify('meera-crafts');
    expect(service.accountOf('meera-crafts')?.isVerified).toBe(true);
  });
});
