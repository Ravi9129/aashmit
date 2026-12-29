import { clickText, render } from '@shared/testing/render';
import { ShareListButton } from './share-list-button';

describe('ShareListButton', () => {
  it('copies a link with the products', async () => {
    const copied: string[] = [];
    vi.stubGlobal('navigator', {
      clipboard: { writeText: async (text: string) => void copied.push(text) },
    });
    const { fixture, element } = await render(ShareListButton, { productIds: ['a', 'b'] });
    clickText(element, 'Share this list');
    await fixture.whenStable();
    vi.unstubAllGlobals();
    expect(copied[0]).toContain('/shared-list?ids=a,b');
  });
});
