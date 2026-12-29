import { render } from '@shared/testing/render';
import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { BuyBar } from './buy-bar';

describe('BuyBar', () => {
  it('shows after the buy buttons are scrolled away', async () => {
    let report: (entries: unknown[]) => void = () => undefined;
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: typeof report) {
          report = callback;
        }
        observe = () => undefined;
        disconnect = () => undefined;
      },
    );
    const { fixture, element } = await render(BuyBar, {
      product: SAMPLE_PRODUCTS[0],
      watched: document.createElement('div'),
    });
    const bar = element.querySelector('.bar')!;
    expect(bar.classList).not.toContain('visible');
    report([{ isIntersecting: false, boundingClientRect: { top: -100 } }]);
    await fixture.whenStable();
    expect(bar.classList).toContain('visible');
    vi.unstubAllGlobals();
  });
});
