import { fakeApi } from '@shared/testing/fake-api';
import { SAMPLE_OFFERS } from '@modules/offers/testing/sample-offers';
import { render } from '@shared/testing/render';
import { QuantityOfferProgress } from './quantity-offer-progress';

describe('QuantityOfferProgress', () => {
  it('says what is missing and what is reached', async () => {
    localStorage.clear();
    fakeApi().on('GET /store/offers', SAMPLE_OFFERS);
    const { fixture, element } = await render(QuantityOfferProgress, { pieces: 2 });
    expect(element.textContent).toContain('Add 1 more piece for 5% off');
    fixture.componentRef.setInput('pieces', 5);
    await fixture.whenStable();
    expect(element.textContent).toContain('10% off for 5 or more pieces is included');
    expect(element.textContent).not.toContain('Add');
  });
});
