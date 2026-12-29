import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { DrawingSpin } from './drawing-spin';

describe('DrawingSpin', () => {
  it('turns the flat drawing when the browser cannot draw in 3D', async () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
    const { element } = await render(DrawingSpin, {
      artwork: SAMPLE_PRODUCTS[0].artwork,
      angle: 90,
    });
    expect(element.querySelector<HTMLElement>('app-product-artwork')?.style.transform).toBe(
      'rotateY(90deg)',
    );
    vi.restoreAllMocks();
  });
});
