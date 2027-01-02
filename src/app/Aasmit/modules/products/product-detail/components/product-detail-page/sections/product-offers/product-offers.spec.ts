import { fakeApi } from '@shared/testing/fake-api';
import { SAMPLE_OFFERS } from '@modules/offers/testing/sample-offers';
import { render } from '@shared/testing/render';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { ProductOffers } from './product-offers';

describe('ProductOffers', () => {
  it('lists only coupons for the department', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/offers', SAMPLE_OFFERS);
    const { element } = await render(ProductOffers, { product: SAMPLE_PRODUCTS[0] });
    expect(element.textContent).toContain('AASMIT10');
    expect(element.textContent).not.toContain('SHINE150');
  });
});
