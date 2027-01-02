import { render } from '@shared/testing/render';
import { CollectionsPage } from './collections-page';

describe('CollectionsPage', () => {
  it('shows the open collections', async () => {
    localStorage.clear();
    const { element } = await render(CollectionsPage);
    expect(element.textContent).toContain('Festive evening');
  });
});
