import { clickText, fill, render } from '@shared/testing/render';
import { DEFAULT_MARKETPLACE_SETTINGS } from '../../data/marketplace-settings.data';
import { MarketplaceAmounts } from './marketplace-amounts';

describe('MarketplaceAmounts', () => {
  it('does not save a minus amount', async () => {
    const { fixture, element } = await render(MarketplaceAmounts, {
      settings: DEFAULT_MARKETPLACE_SETTINGS,
    });
    const saved: unknown[] = [];
    fixture.componentInstance.saved.subscribe((changes) => saved.push(changes));
    fill(element, 'input', '-5');
    clickText(element, 'Save amounts');
    expect(saved).toEqual([]);
    fill(element, 'input', '49');
    clickText(element, 'Save amounts');
    expect(saved[0]).toMatchObject({ shippingFee: 49, freeShippingAbove: 999 });
  });
});
