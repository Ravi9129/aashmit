import { render } from '@shared/testing/render';
import { SizeGuide } from './size-guide';

describe('SizeGuide', () => {
  it('uses waist sizes for trousers', async () => {
    const { fixture, element } = await render(SizeGuide, { categorySlug: 'hoodies' });
    expect(element.querySelector('td')?.textContent).toBe('S');
    fixture.componentRef.setInput('categorySlug', 'chinos');
    await fixture.whenStable();
    expect(element.querySelector('td')?.textContent).toBe('28');
  });
});
