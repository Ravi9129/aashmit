import { fakeApi } from '@shared/testing/fake-api';
import { render } from '@shared/testing/render';
import { BrandPage } from './brand-page';

describe('BrandPage', () => {
  it('shows only brands that the API gives', async () => {
    fakeApi().on('GET /store/brands', [
      { brandId: 1, slug: 'aasmit', name: 'Aasmit', description: '', productCount: 16 },
    ]);
    const { fixture, element } = await render(BrandPage, { brandId: 'meera' });
    expect(element.textContent).toContain('This brand is not available');
    fixture.componentRef.setInput('brandId', 'aasmit');
    await fixture.whenStable();
    expect(element.querySelector('app-product-card')).not.toBeNull();
    expect(fakeApi().requests.some(({ query }) => query.includes('brand'))).toBe(true);
  });
});
