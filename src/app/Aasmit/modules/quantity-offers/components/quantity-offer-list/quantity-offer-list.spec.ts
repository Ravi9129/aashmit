import { fakeApi } from '@shared/testing/fake-api';
import { SAMPLE_OFFERS } from '@modules/offers/testing/sample-offers';
import { render } from '@shared/testing/render';
import { QuantityOfferList } from './quantity-offer-list';

describe('QuantityOfferList', () => {
  it('shows every active step', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/offers', SAMPLE_OFFERS);
    const { element } = await render(QuantityOfferList);
    expect(element.querySelectorAll('li').length).toBe(2);
    expect(element.textContent).toContain('5% off');
  });
});
