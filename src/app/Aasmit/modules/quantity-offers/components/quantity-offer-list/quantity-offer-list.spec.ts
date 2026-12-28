import { render } from '@shared/testing/render';
import { QuantityOfferList } from './quantity-offer-list';

describe('QuantityOfferList', () => {
  it('shows every active step', async () => {
    localStorage.clear();
    const { element } = await render(QuantityOfferList);
    expect(element.querySelectorAll('li').length).toBe(2);
    expect(element.textContent).toContain('5% off');
  });
});
