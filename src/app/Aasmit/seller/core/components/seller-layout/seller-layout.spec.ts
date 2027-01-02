import { SellerCompany } from '@seller/models/seller-company.model';
import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { signInAs } from '@shared/testing/sign-in-as';
import { SELLER_LINKS } from '../../../data/seller-navigation.data';
import { sampleCompany } from '../../../testing/sample-company';
import { SellerLayout } from './seller-layout';

describe('SellerLayout', () => {
  const open = async (changes: Partial<SellerCompany>) => {
    localStorage.clear();
    signInAs({ role: 'seller' });
    fakeApi().on('GET /seller/company', sampleCompany(changes));
    const { fixture, element } = await render(SellerLayout);
    await vi.waitFor(() => expect(element.textContent).toContain('Meera Crafts'));
    await fixture.whenStable();
    return element;
  };

  it('tells other sellers that the store is closed to them', async () => {
    const element = await open({});
    expect(element.textContent).toContain('Shoppers cannot see products of other sellers yet.');
    expect(element.querySelectorAll('nav a').length).toBe(SELLER_LINKS.length);
  });

  it('shows our own store without a notice', async () => {
    expect((await open({ isOwnStore: true })).querySelector('.notice')).toBeNull();
  });

  it('keeps applicants out of the pages', async () => {
    const element = await open({ status: 'in-review' });
    expect(element.querySelector('router-outlet')).toBeNull();
    expect(element.textContent).toContain('In review');
  });
});
