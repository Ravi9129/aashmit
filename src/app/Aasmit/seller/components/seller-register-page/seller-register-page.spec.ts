import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { fakeApi, refuse } from '@shared/testing/fake-api';
import { clickText, fill, fillAll, render } from '@shared/testing/render';
import { signInAs, signInResult } from '@shared/testing/sign-in-as';
import { SessionService } from '@users/core/services/session.service';
import { sampleCompany } from '../../testing/sample-company';
import { SellerForm } from '../seller-form/seller-form';
import { SellerRegisterPage } from './seller-register-page';

describe('SellerRegisterPage', () => {
  it('registers a store after the code, next to the shopper account', async () => {
    localStorage.clear();
    signInAs({ role: 'customer', accountId: '5' });
    fakeApi()
      .on('POST /store/seller-applications/send-code')
      .on('POST /store/seller-applications', refuse(400, 'The code is wrong or too old.'));
    const { fixture, element } = await render(SellerRegisterPage);
    fillAll(element, 'input[type=password]', 'long-enough');
    fixture.debugElement
      .query(By.directive(SellerForm))
      .componentInstance.saved.emit(sampleCompany());
    await vi.waitFor(() => expect(element.textContent).toContain('6-digit code'));
    fill(element, 'input', '123456');
    clickText(element, 'Confirm code');
    await vi.waitFor(() => expect(element.textContent).toContain('wrong or too old'));
    const session = TestBed.inject(SessionService);
    expect(session.sessionOf('seller')).toBeNull();

    fakeApi().on('POST /store/seller-applications', signInResult({ role: 'seller' }));
    clickText(element, 'Confirm code');
    await vi.waitFor(() => expect(element.textContent).toContain('Application sent'));
    expect(session.sessionOf('seller')).not.toBeNull();
    expect(session.customerId()).toBe('5');
  });
});
