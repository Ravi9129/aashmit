import { fakeApi } from '@shared/testing/fake-api';
import { clickText, fill, render } from '@shared/testing/render';
import { QuantityOffersPage } from './quantity-offers-page';

describe('QuantityOffersPage', () => {
  it('adds a step', async () => {
    const steps: object[] = [];
    fakeApi()
      .on('GET /master/quantity-offers', () => steps)
      .on('PUT /master/quantity-offers/8', ({ body }: { body: object }) => {
        steps.push({ pieces: 8, ...body });
      });
    const { fixture, element } = await render(QuantityOffersPage);
    fill(element, 'input[type="number"]', '8');
    clickText(element, 'Save step');
    await fixture.whenStable();
    expect(element.textContent).toContain('8 or more pieces: 5% off');
  });
});
