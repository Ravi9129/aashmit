import { TestBed } from '@angular/core/testing';
import { render } from '@shared/testing/render';
import { SessionService } from '@users/core/services/session.service';
import { SELLER_LINKS } from '../../../data/seller-navigation.data';
import { SellerLayout } from './seller-layout';

describe('SellerLayout', () => {
  const open = async (accountId: string) => {
    localStorage.clear();
    TestBed.inject(SessionService).signIn({ role: 'seller', name: 'S', accountId });
    const { element } = await render(SellerLayout);
    return element;
  };

  it('tells other sellers that the store is closed to them', async () => {
    const element = await open('meera-crafts');
    expect(element.textContent).toContain('Shoppers cannot see products of other sellers yet.');
    expect(element.querySelectorAll('nav a').length).toBe(SELLER_LINKS.length);
  });

  it('shows our own store without a notice', async () => {
    expect((await open('aasmit')).querySelector('.notice')).toBeNull();
  });

  it('keeps applicants out of the pages', async () => {
    const element = await open('north-loom');
    expect(element.querySelector('router-outlet')).toBeNull();
    expect(element.textContent).toContain('In review');
  });
});
