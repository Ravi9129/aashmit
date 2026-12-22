import { TestBed } from '@angular/core/testing';
import { clickText } from '@shared/testing/render';
import { TEST_USERS } from '@users/core/data/test-users.data';
import { SessionService } from '@users/core/services/session.service';
import { SellerBrandsPage } from './seller-brands-page';

describe('SellerBrandsPage', () => {
  it('sends a request once', async () => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn(TEST_USERS[3]);
    const fixture = TestBed.createComponent(SellerBrandsPage);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const send = async () => {
      const [name, proof] = element.querySelectorAll<HTMLInputElement>('input');
      name.value = 'Blue Kite';
      proof.value = 'TM 1';
      for (const field of [name, proof]) field.dispatchEvent(new Event('input'));
      clickText(element, 'Send request');
      await fixture.whenStable();
    };
    await send();
    expect(element.querySelectorAll('app-brand-request-row').length).toBe(3);
    await send();
    expect(element.textContent).toContain('You have already asked for this brand.');
  });
});
