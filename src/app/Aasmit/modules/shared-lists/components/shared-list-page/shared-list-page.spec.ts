import { render } from '@shared/testing/render';
import { SharedListPage } from './shared-list-page';

describe('SharedListPage', () => {
  it('shows the products of the link and ignores unknown ones', async () => {
    localStorage.clear();
    const { fixture, element } = await render(SharedListPage, { ids: 'blue-stone-ring,nothing' });
    expect(element.querySelectorAll('app-product-card')).toHaveLength(1);
    fixture.componentRef.setInput('ids', undefined);
    await fixture.whenStable();
    expect(element.textContent).toContain('This list is empty');
  });
});
