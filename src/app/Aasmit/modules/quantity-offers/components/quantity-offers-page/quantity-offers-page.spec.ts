import { clickText, fill, render } from '@shared/testing/render';
import { QuantityOffersPage } from './quantity-offers-page';

describe('QuantityOffersPage', () => {
  it('adds a step', async () => {
    localStorage.clear();
    const { fixture, element } = await render(QuantityOffersPage);
    fill(element, 'input[type="number"]', '8');
    clickText(element, 'Save step');
    await fixture.whenStable();
    expect(element.textContent).toContain('8 or more pieces: 5% off');
  });
});
