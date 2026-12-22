import { TestBed } from '@angular/core/testing';
import { clickText } from '@shared/testing/render';
import { SellerAccountService } from '../../services/seller-account.service';
import { SellerStatusPanel } from './seller-status-panel';

describe('SellerStatusPanel', () => {
  it('lets a rejected seller correct the details', async () => {
    localStorage.clear();
    const accounts = TestBed.inject(SellerAccountService);
    accounts.setStatus('north-loom', 'rejected', 'Address is not complete');
    const fixture = TestBed.createComponent(SellerStatusPanel);
    fixture.componentRef.setInput('seller', accounts.sellerById('north-loom'));
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Address is not complete');
    clickText(fixture.nativeElement, 'Send again');
    expect(accounts.sellerById('north-loom')?.status).toBe('in-review');
  });
});
