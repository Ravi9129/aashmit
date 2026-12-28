import { render } from '@shared/testing/render';
import { OffersPage } from './offers-page';

describe('OffersPage', () => {
  it('shows coupons, steps and savings together', async () => {
    localStorage.clear();
    const { element } = await render(OffersPage);
    expect(element.textContent).toContain('AASMIT10');
    expect(element.textContent).toContain('Buy more, save more');
    expect(element.querySelectorAll('app-product-card').length).toBeGreaterThan(5);
  });
});
