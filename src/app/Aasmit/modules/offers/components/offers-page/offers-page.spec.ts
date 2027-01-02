import { fakeApi } from '@shared/testing/fake-api';
import { SAMPLE_OFFERS } from '@modules/offers/testing/sample-offers';
import { render } from '@shared/testing/render';
import { OffersPage } from './offers-page';

describe('OffersPage', () => {
  it('shows coupons, steps and savings together', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/offers', SAMPLE_OFFERS);
    const { element } = await render(OffersPage);
    expect(element.textContent).toContain('AASMIT10');
    expect(element.textContent).toContain('Buy more, save more');
    expect(element.querySelectorAll('app-product-card').length).toBeGreaterThan(5);
  });
});
