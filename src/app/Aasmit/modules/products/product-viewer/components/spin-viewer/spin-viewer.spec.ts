import { SAMPLE_PRODUCTS } from '@modules/products/catalog/testing/sample-catalog';
import { render } from '@shared/testing/render';
import { SpinViewer } from './spin-viewer';

describe('SpinViewer', () => {
  const press = (element: Element | null, key: string) =>
    element?.dispatchEvent(new KeyboardEvent('keydown', { key }));

  it('turns with the arrow keys and stops turning on its own', async () => {
    const { fixture, element } = await render(SpinViewer, {
      artwork: SAMPLE_PRODUCTS[0].artwork,
      name: 'Hoodie',
      imageUrls: ['/a.jpg', '/b.jpg'],
    });
    const stage = element.querySelector('[role="slider"]');
    const angle = () => Number(stage?.getAttribute('aria-valuenow'));
    press(stage, 'ArrowRight');
    await fixture.whenStable();
    const before = angle();
    press(stage, 'ArrowRight');
    await fixture.whenStable();
    expect((angle() - before + 360) % 360).toBe(15);
    expect(element.querySelector('button')?.getAttribute('aria-label')).toBe('Turn on its own');
  });
});
