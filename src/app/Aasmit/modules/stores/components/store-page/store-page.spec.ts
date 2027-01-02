import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { StorePage } from './store-page';

describe('StorePage', () => {
  it('shows our own store and hides others', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/stores/aasmit', {
      sellerId: 1,
      slug: 'aasmit',
      storeName: 'Aasmit',
      isOwnStore: true,
    });
    const { fixture, element } = await render(StorePage, { sellerId: 'aasmit' });
    expect(element.querySelectorAll('app-product-card').length).toBeGreaterThan(5);
    fixture.componentRef.setInput('sellerId', 'meera-crafts');
    await fixture.whenStable();
    expect(element.textContent).toContain('This store is not available');
  });
});
