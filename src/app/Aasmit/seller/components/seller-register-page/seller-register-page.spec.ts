import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { MarketplaceSettingsService } from '@master/services/marketplace-settings.service';
import { SELLER_ACCOUNTS } from '@seller/data/seller-accounts.data';
import { clickText, fill, render } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { TestUserService } from '@users/core/services/test-user.service';
import { SellerForm } from '../seller-form/seller-form';
import { SellerRegisterPage } from './seller-register-page';

describe('SellerRegisterPage', () => {
  it('says when the store is not open to sellers', async () => {
    localStorage.clear();
    const { fixture, element } = await render(SellerRegisterPage);
    expect(element.querySelector('.notice')).not.toBeNull();
    TestBed.inject(MarketplaceSettingsService).update({ sellersAllowed: true });
    await fixture.whenStable();
    expect(element.querySelector('.notice')).toBeNull();
  });

  it('registers a store after the code, next to the shopper account', async () => {
    localStorage.clear();
    const session = TestBed.inject(SessionService);
    session.signIn(TEST_USERS[0]);
    const { fixture, element } = await render(SellerRegisterPage);
    element.querySelectorAll<HTMLInputElement>('input[type=password]').forEach((input) => {
      input.value = 'long-enough';
      input.dispatchEvent(new Event('input'));
    });
    const details = { ...SELLER_ACCOUNTS[1], email: 'shopper@aasmit.test' };
    fixture.debugElement.query(By.directive(SellerForm)).componentInstance.saved.emit(details);
    await fixture.whenStable();
    expect(session.sessionOf('seller')).toBeNull();
    fill(element, 'input', element.querySelector('.test-code strong')!.textContent!);
    clickText(element, 'Confirm code');
    await fixture.whenStable();
    expect(element.textContent).toContain('Application sent');
    expect(session.sessionOf('seller')?.name).toBe(details.storeName);
    expect(session.customerId()).toBe('sample-shopper');
    expect(
      TestBed.inject(TestUserService).find('seller', 'shopper@aasmit.test', 'long-enough'),
    ).toBeDefined();
  });
});
