import { render } from '@shared/testing/render';
import { SIZE_GUIDES } from '../../testing/sample-size-guides';
import { SizeGuide } from './size-guide';

describe('SizeGuide', () => {
  it('shows the table it gets', async () => {
    const { fixture, element } = await render(SizeGuide, { table: SIZE_GUIDES['tops'] });
    expect(element.querySelector('td')?.textContent).toBe('S');
    fixture.componentRef.setInput('table', SIZE_GUIDES['trousers']);
    await fixture.whenStable();
    expect(element.querySelector('td')?.textContent).toBe('28');
  });
});
