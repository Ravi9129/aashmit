import { TestBed } from '@angular/core/testing';
import { SELLER_ACCOUNTS } from '../data/seller-accounts.data';
import { SellerAccountService } from './seller-account.service';

describe('SellerAccountService', () => {
  const { id: _id, status: _status, appliedOn: _on, ...details } = SELLER_ACCOUNTS[1];
  let service: SellerAccountService;

  beforeEach(() => {
    localStorage.clear();
    service = TestBed.inject(SellerAccountService);
  });

  it('sends a corrected application back for review', () => {
    const { id } = service.apply(details);
    expect(service.sellerById(id)?.status).toBe('in-review');
    service.setStatus(id, 'rejected', 'Wrong GSTIN');
    service.updateDetails(id, details);
    expect(service.sellerById(id)).toMatchObject({ status: 'in-review', statusReason: undefined });
  });

  it('never suspends our own store', () => {
    service.setStatus('aasmit', 'suspended');
    expect(service.sellerById('aasmit')?.status).toBe('approved');
  });
});
