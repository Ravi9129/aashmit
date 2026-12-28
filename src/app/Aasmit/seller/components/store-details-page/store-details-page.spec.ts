import { TestBed } from '@angular/core/testing';
import { clickText, fill } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { SellerAccountService } from '../../services/seller-account.service';
import { StoreDetailsPage } from './store-details-page';

describe('StoreDetailsPage', () => {
  it('saves the store name', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[3]);
    const fixture = TestBed.createComponent(StoreDetailsPage);
    await fixture.whenStable();
    fill(fixture.nativeElement, 'app-seller-form input', 'Meera Studio');
    clickText(fixture.nativeElement, 'Save details');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Saved.');
    expect(TestBed.inject(SellerAccountService).sellerById('meera-crafts')).toMatchObject({
      storeName: 'Meera Studio',
      status: 'approved',
    });
  });
});
