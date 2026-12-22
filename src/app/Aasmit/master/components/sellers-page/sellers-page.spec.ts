import { TestBed } from '@angular/core/testing';
import { SellerAccountService } from '@seller/services/seller-account.service';
import { clickText, fill, render } from '@shared/testing/render';
import { stubDialog } from '@shared/testing/stub-dialog';
import { SellersPage } from './sellers-page';

describe('SellersPage', () => {
  it('approves an applicant and stops a seller with a reason', async () => {
    localStorage.clear();
    stubDialog();
    const { fixture, element } = await render(SellersPage);
    const accounts = TestBed.inject(SellerAccountService);
    clickText(element, 'Approve');
    expect(accounts.sellerById('north-loom')?.status).toBe('approved');
    clickText(element, 'Stop selling');
    await fixture.whenStable();
    fill(element, 'dialog textarea', 'Late orders');
    clickText(element, 'Send to seller');
    expect(accounts.sellerById('meera-crafts')).toMatchObject({
      status: 'suspended',
      statusReason: 'Late orders',
    });
  });
});
