import { clickText, render } from '@shared/testing/render';
import { Pager } from './pager';

describe('Pager', () => {
  it('goes to the next page and back', async () => {
    const { fixture, element } = await render(Pager, { total: 50, pageSize: 24, page: 1 });
    clickText(element, 'Next');
    await fixture.whenStable();
    expect(element.textContent).toContain('Page 2 of 3');
    clickText(element, 'Previous');
    expect(fixture.componentInstance.page()).toBe(1);
  });

  it('hides itself when one page is enough', async () => {
    const { element } = await render(Pager, { total: 24, pageSize: 24, page: 1 });
    expect(element.querySelector('nav')).toBeNull();
  });
});
